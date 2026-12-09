package com.example.phonelimiter

import android.app.Activity
import android.app.AlertDialog
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Color
import android.graphics.Matrix
import android.media.ExifInterface
import android.os.Bundle
import android.provider.MediaStore
import android.view.Gravity
import android.view.ViewGroup
import android.widget.*
import androidx.core.content.FileProvider
import java.io.File

/** "The Magic" reading plan: choose a focus, then one practice a day with your own page photos. */
class MagicActivity : Activity() {
    private lateinit var content: LinearLayout
    private var pendingPhoto: File? = null
    private val gold = Color.parseColor("#E0A458")

    override fun onCreate(b: Bundle?) {
        super.onCreate(b)
        content = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(Ui.dp(this@MagicActivity, 16), Ui.dp(this@MagicActivity, 32), Ui.dp(this@MagicActivity, 16), Ui.dp(this@MagicActivity, 32))
        }
        setContentView(ScrollView(this).apply { setBackgroundColor(Ui.BG); addView(content) })
        build()
    }

    override fun onResume() { super.onResume(); Japa.ownScreensOpen++ }
    override fun onPause() { Japa.ownScreensOpen = (Japa.ownScreensOpen - 1).coerceAtLeast(0); UsageService.refresh(this); super.onPause() }

    private fun build() {
        val c = this
        content.removeAllViews()
        content.addView(Ui.text(c, "🪄 The Magic", 26f, bold = true).apply { setPadding(0, 0, 0, Ui.dp(c, 12)) })
        val start = Magic.startArea(c)
        if (start == null) { chooser(); return }

        val (area, practice) = Magic.today(c)!!
        val done = Magic.doneToday(c)
        val idx = (Magic.dayNumber(c) - 1) % Magic.plan(start).size
        val inArea = Magic.plan(start).take(idx + 1).count { it.first == area }

        content.addView(Ui.card(c).apply {
            addView(Ui.text(c, "Day ${Magic.dayNumber(c)} · ${area.emoji} ${area.name} ($inArea of ${area.practices.size})", 15f, gold))
            addView(Ui.text(c, practice.title, 24f, bold = true).apply { setPadding(0, Ui.dp(c, 6), 0, 0) })
            addView(Ui.text(c, "Page ${practice.page}", 17f, Ui.MUTED).apply { setPadding(0, Ui.dp(c, 2), 0, Ui.dp(c, 10)) })
            if (done) {
                addView(Ui.text(c, "✅ Done for today. Tomorrow: ${Magic.at(start, Magic.pos(c)).second.title}", 16f, Color.parseColor("#4CD98A")))
                addView(Ui.button(c, "Undo", Color.parseColor("#263449")).apply {
                    setOnClickListener { Magic.markDone(c, false); build() }
                })
            } else addView(Ui.button(c, "✅ I did today's practice").apply {
                setOnClickListener {
                    Magic.markDone(c, true); Badges.onHabitToggled(c)
                    Toast.makeText(c, "🪄 Well done! read 🪄📚 is ticked.", Toast.LENGTH_SHORT).show(); build()
                }
            })
        })

        // The reader's own photos of the practice pages
        content.addView(Ui.card(c).apply {
            addView(Ui.text(c, "Your page photos", 18f, bold = true))
            val photos = Magic.photos(c, practice)
            if (photos.isEmpty()) addView(Ui.text(c, "Take a photo of page ${practice.page} (and the next pages of this practice) to read it here. Photos stay only on your phone.", 14f, Ui.MUTED))
            for (f in photos) addView(photoView(f), LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply { topMargin = Ui.dp(c, 10) })
            if (photos.isNotEmpty()) addView(Ui.text(c, "Tap a photo to zoom · long-press to delete", 13f, Ui.MUTED).apply { setPadding(0, Ui.dp(c, 6), 0, 0) })
            addView(Ui.button(c, "📷 Take page photo").apply { setOnClickListener { takePhoto(practice) } })
            addView(Ui.button(c, "🖼 Add from gallery", Color.parseColor("#263449")).apply { setOnClickListener { pickPhotos(practice) } })
        })

        // The whole plan with progress
        content.addView(Ui.card(c).apply {
            addView(Ui.text(c, "Your plan", 18f, bold = true))
            var lastArea: String? = null
            Magic.plan(start).forEachIndexed { i, (a, p) ->
                if (a.name != lastArea) { lastArea = a.name; addView(Ui.text(c, "${a.emoji} ${a.name}", 16f, gold, true).apply { setPadding(0, Ui.dp(c, 10), 0, Ui.dp(c, 2)) }) }
                val mark = when { i < idx || (i == idx && done) -> "✓"; i == idx -> "▶"; else -> "○" }
                addView(Ui.text(c, "$mark  ${p.title} — p${p.page}", 15f,
                    if (i == idx) Color.WHITE else if (mark == "✓") Color.parseColor("#4CD98A") else Ui.MUTED, i == idx)
                    .apply { setPadding(Ui.dp(c, 8), Ui.dp(c, 3), 0, Ui.dp(c, 3)) })
            }
            addView(Ui.button(c, "Change focus (starts again)", Color.parseColor("#263449")).apply {
                setOnClickListener {
                    AlertDialog.Builder(c).setTitle("Start again with…")
                        .setItems(Magic.AREAS.map { "${it.emoji} ${it.name}" }.toTypedArray()) { _, w -> Magic.choose(c, w); build() }
                        .setNegativeButton("Cancel", null).show()
                }
            })
        })
    }

    private fun chooser() {
        val c = this
        content.addView(Ui.card(c).apply {
            addView(Ui.text(c, "What do you want to focus on?", 20f, bold = true))
            addView(Ui.text(c, "One practice a day. When this area is finished, the next one starts (Health → Money → Career).", 14f, Ui.MUTED).apply { setPadding(0, Ui.dp(c, 6), 0, Ui.dp(c, 6)) })
            Magic.AREAS.forEachIndexed { i, a ->
                addView(Ui.button(c, "${a.emoji} ${a.name}").apply { setOnClickListener { Magic.choose(c, i); build() } })
            }
        })
    }

    private fun photoView(f: File) = ImageView(this).apply {
        adjustViewBounds = true; scaleType = ImageView.ScaleType.FIT_CENTER
        setImageBitmap(load(f))
        setOnClickListener {
            val uri = FileProvider.getUriForFile(this@MagicActivity, "$packageName.files", f)
            runCatching { startActivity(Intent(Intent.ACTION_VIEW).setDataAndType(uri, "image/*").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)) }
        }
        setOnLongClickListener {
            AlertDialog.Builder(this@MagicActivity).setMessage("Delete this photo?")
                .setPositiveButton("Delete") { _, _ -> f.delete(); build() }.setNegativeButton("Cancel", null).show(); true
        }
    }

    /** Scaled-down, upright bitmap so big camera photos don't run out of memory. */
    private fun load(f: File): Bitmap? = runCatching {
        val o = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        BitmapFactory.decodeFile(f.path, o)
        var s = 1; while (o.outWidth / (s * 2) >= 1200) s *= 2
        val bmp = BitmapFactory.decodeFile(f.path, BitmapFactory.Options().apply { inSampleSize = s })
        val deg = when (ExifInterface(f.path).getAttributeInt(ExifInterface.TAG_ORIENTATION, 1)) {
            ExifInterface.ORIENTATION_ROTATE_90 -> 90f; ExifInterface.ORIENTATION_ROTATE_180 -> 180f
            ExifInterface.ORIENTATION_ROTATE_270 -> 270f; else -> 0f }
        if (deg == 0f) bmp else Bitmap.createBitmap(bmp, 0, 0, bmp.width, bmp.height, Matrix().apply { postRotate(deg) }, true)
    }.getOrNull()

    private fun takePhoto(p: Magic.Practice) {
        val f = File(Magic.photoDir(this, p), "${System.currentTimeMillis()}.jpg")
        pendingPhoto = f
        val uri = FileProvider.getUriForFile(this, "$packageName.files", f)
        val i = Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT, uri)
            .addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION or Intent.FLAG_GRANT_READ_URI_PERMISSION)
        runCatching { startActivityForResult(i, CAMERA) }.onFailure { Toast.makeText(this, "No camera app found", Toast.LENGTH_SHORT).show() }
    }

    private var pickFor: Magic.Practice? = null
    private fun pickPhotos(p: Magic.Practice) {
        pickFor = p
        val i = Intent(Intent.ACTION_GET_CONTENT).setType("image/*").putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
        runCatching { startActivityForResult(Intent.createChooser(i, "Choose page photos"), GALLERY) }
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(req: Int, res: Int, data: Intent?) {
        super.onActivityResult(req, res, data)
        if (req == CAMERA) {
            pendingPhoto?.let { if (res != RESULT_OK || it.length() == 0L) it.delete() }
            pendingPhoto = null
        }
        if (req == GALLERY && res == RESULT_OK && data != null) {
            val p = pickFor ?: return
            val uris = data.clipData?.let { cd -> (0 until cd.itemCount).map { cd.getItemAt(it).uri } } ?: listOfNotNull(data.data)
            uris.forEachIndexed { n, u ->
                runCatching {
                    contentResolver.openInputStream(u)?.use { inp ->
                        File(Magic.photoDir(this, p), "${System.currentTimeMillis()}_$n.jpg").outputStream().use { inp.copyTo(it) }
                    }
                }
            }
        }
        build()
    }

    companion object { private const val CAMERA = 31; private const val GALLERY = 32 }
}
