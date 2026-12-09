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
    private lateinit var scroll: ScrollView
    /** Practice whose pages are shown (null = today's). */
    private var viewing: Magic.Practice? = null
    private var photoCard: android.view.View? = null
    private val gold = Color.parseColor("#E0A458")

    override fun onCreate(b: Bundle?) {
        super.onCreate(b)
        content = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(Ui.dp(this@MagicActivity, 16), Ui.dp(this@MagicActivity, 32), Ui.dp(this@MagicActivity, 16), Ui.dp(this@MagicActivity, 32))
        }
        scroll = ScrollView(this).apply { setBackgroundColor(Ui.BG); addView(content) }
        setContentView(scroll)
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

        // The reader's own photos of the practice pages (today's, or one picked from the plan)
        val shown = viewing ?: practice
        photoCard = Ui.card(c).apply {
            addView(Ui.text(c, if (shown == practice) "Your page photos" else "📖 ${shown.title} — p${shown.page}", 18f, bold = true))
            if (shown != practice) addView(Ui.button(c, "← Back to today's practice", Color.parseColor("#263449")).apply {
                setOnClickListener { viewing = null; build() }
            })
            val photos = Magic.photos(c, shown)
            val range = Magic.pagesOf(c, shown)
            if (photos.isNotEmpty()) addView(Ui.text(c, (if (range.first == range.last) "Page ${range.first}" else "Pages ${range.first}–${range.last}") + ". If the practice continues, add the next page.", 13f, Ui.MUTED).apply { setPadding(0, Ui.dp(c, 2), 0, Ui.dp(c, 4)) })
            if (photos.isEmpty()) addView(Ui.text(c, "Starts on page ${range.first}. Add a photo of each page of this practice to read it here. Photos stay only on your phone.", 14f, Ui.MUTED))
            for (ph in photos) {
                addView(Ui.text(c, "Page ${ph.page}  ✎", 15f, gold, true).apply {
                    setPadding(0, Ui.dp(c, 12), 0, Ui.dp(c, 4))
                    setOnClickListener { editPage(ph) }
                })
                addView(photoView(ph.file), LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT))
            }
            if (photos.isNotEmpty()) addView(Ui.text(c, "Tap a photo to zoom · long-press to delete · tap ✎ to change its page number", 13f, Ui.MUTED).apply { setPadding(0, Ui.dp(c, 6), 0, 0) })
            addView(Ui.button(c, "📷 Take page photo").apply { setOnClickListener { takePhoto(shown) } })
            addView(Ui.button(c, "🖼 Add from gallery", Color.parseColor("#263449")).apply { setOnClickListener { pickPhotos(shown) } })
        }
        content.addView(photoCard)

        // The whole plan with progress
        content.addView(Ui.card(c).apply {
            addView(Ui.text(c, "Your plan", 18f, bold = true))
            var lastArea: String? = null
            Magic.plan(start).forEachIndexed { i, (a, p) ->
                if (a.name != lastArea) { lastArea = a.name; addView(Ui.text(c, "${a.emoji} ${a.name}", 16f, gold, true).apply { setPadding(0, Ui.dp(c, 10), 0, Ui.dp(c, 2)) }) }
                val mark = when { i < idx || (i == idx && done) -> "✓"; i == idx -> "▶"; else -> "○" }
                val n = Magic.photos(c, p).size
                addView(LinearLayout(c).apply {
                    gravity = Gravity.CENTER_VERTICAL
                    addView(Ui.text(c, "$mark  ${p.title} — p${p.page}" + (if (n > 0) "  📷$n" else ""), 15f,
                        if (i == idx || p == shown) Color.WHITE else if (mark == "✓") Color.parseColor("#4CD98A") else Ui.MUTED, i == idx || p == shown)
                        .apply {
                            setPadding(Ui.dp(c, 8), Ui.dp(c, 8), 0, Ui.dp(c, 8))
                            setOnClickListener { show(p) }
                        }, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
                    addView(TextView(c).apply {
                        text = "+"; textSize = 22f; setTextColor(Color.WHITE); gravity = Gravity.CENTER
                        background = Ui.rounded(Ui.ACCENT, Ui.dp(c, 18).toFloat(), c)
                        setOnClickListener { addFor(p) }
                    }, LinearLayout.LayoutParams(Ui.dp(c, 36), Ui.dp(c, 36)))
                })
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

    /** Show this practice's pages at the top. */
    private fun show(p: Magic.Practice) {
        viewing = p; build()
        scroll.post { photoCard?.let { scroll.smoothScrollTo(0, it.top) } }
    }

    /** "+" next to a practice: take photos or pick from the gallery for it. */
    private fun addFor(p: Magic.Practice) {
        AlertDialog.Builder(this).setTitle("Add pages for ${p.title}")
            .setItems(arrayOf("📷 Take page photo", "🖼 Add from gallery (select many)")) { _, w ->
                viewing = p
                if (w == 0) takePhoto(p) else pickPhotos(p)
            }.setNegativeButton("Cancel", null).show()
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
        val f = Magic.newPhotoFile(this, p, Magic.nextMissingPage(this, p))
        pendingPhoto = f; pickFor = p
        val uri = FileProvider.getUriForFile(this, "$packageName.files", f)
        val i = Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT, uri)
            .addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION or Intent.FLAG_GRANT_READ_URI_PERMISSION)
        runCatching { startActivityForResult(i, CAMERA) }.onFailure { Toast.makeText(this, "No camera app found", Toast.LENGTH_SHORT).show() }
    }

    private var pickFor: Magic.Practice? = null
    /** Lets you select several photos at once (Android photo picker, else the gallery). */
    private fun pickPhotos(p: Magic.Practice) {
        pickFor = p
        val picker = Intent(MediaStore.ACTION_PICK_IMAGES).putExtra(MediaStore.EXTRA_PICK_IMAGES_MAX, 20)
        val fallback = Intent(Intent.ACTION_GET_CONTENT).setType("image/*")
            .addCategory(Intent.CATEGORY_OPENABLE).putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
        val usePicker = android.os.Build.VERSION.SDK_INT >= 33 && picker.resolveActivity(packageManager) != null
        runCatching { startActivityForResult(if (usePicker) picker else fallback, GALLERY) }
            .onFailure { Toast.makeText(this, "No gallery app found", Toast.LENGTH_SHORT).show() }
        Toast.makeText(this, "Tip: select all the pages at once, in page order", Toast.LENGTH_LONG).show()
    }

    private fun editPage(ph: Magic.Photo) {
        val input = EditText(this).apply { inputType = android.text.InputType.TYPE_CLASS_NUMBER; setText(ph.page.toString()); setSelectAllOnFocus(true) }
        AlertDialog.Builder(this).setTitle("Which page is this photo?")
            .setMessage("If the photo shows two pages, use the page this practice continues on.")
            .setView(input)
            .setPositiveButton("Save") { _, _ -> input.text.toString().toIntOrNull()?.let { Magic.setPage(this, viewing ?: Magic.today(this)?.second, ph, it); build() } }
            .setNegativeButton("Cancel", null).show()
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(req: Int, res: Int, data: Intent?) {
        super.onActivityResult(req, res, data)
        if (req == CAMERA) {
            val f = pendingPhoto; pendingPhoto = null
            if (f != null && (res != RESULT_OK || f.length() == 0L)) { f.delete(); build(); return }
            build()
            val p = pickFor
            if (f != null && p != null) {
                val next = Magic.nextMissingPage(this, p)
                val more = Magic.photos(this, p).none { it.page == next }
                AlertDialog.Builder(this).setMessage("Saved page ${Magic.pageOf(f)}." + if (more) " Take page $next next?" else "")
                    .setPositiveButton(if (more) "📷 Next page" else "📷 Another") { _, _ -> takePhoto(p) }
                    .setNegativeButton("Done", null).show()
            }
            return
        }
        if (req == GALLERY && res == RESULT_OK && data != null) {
            val p = pickFor ?: return
            val uris = data.clipData?.let { cd -> (0 until cd.itemCount).map { cd.getItemAt(it).uri } } ?: listOfNotNull(data.data)
            var page = Magic.nextMissingPage(this, p)
            uris.forEachIndexed { n, u ->
                runCatching {
                    contentResolver.openInputStream(u)?.use { inp ->
                        Magic.newPhotoFile(this, p, page, n).outputStream().use { inp.copyTo(it) }
                    }
                    page++
                }
            }
            if (uris.isNotEmpty()) Toast.makeText(this, "Added ${uris.size} photo(s). Tap ✎ on a photo if its page number is wrong.", Toast.LENGTH_LONG).show()
        }
        build()
    }

    companion object { private const val CAMERA = 31; private const val GALLERY = 32 }
}
