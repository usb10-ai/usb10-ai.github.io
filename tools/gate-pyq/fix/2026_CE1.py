# Hand-typed corrections for questions whose math the PDF text layer cannot give cleanly.
# Keys: q (question HTML), opts (all four), o ({letter: html}), sub ([[old, new], ...] string replacements).
F = {
11: {"q": r'<p>Matrix <i>P</i> is given as</p><p class="c">\(P=\begin{bmatrix}1&0&1\\0&1&0\\1&0&1\end{bmatrix}\)</p><p>The TRUE option is</p>'},
12: {"q": r'<p>Given:</p><p class="c">\(\begin{bmatrix}1&1&1\\1&0&2\end{bmatrix}\begin{Bmatrix}x_1\\x_2\\x_3\end{Bmatrix}=\begin{Bmatrix}0\\0\end{Bmatrix}\)</p><p>The above system of equations represents a</p>'},
13: {"opts": [r"Zero and \(pR/2t\)", r"\(pR/2t\) and Zero", r"\(pR/2t\) and \(pR/4t\)", r"\(pR/4t\) and Zero"]},
27: {"q": r'<p>A matrix is given as:</p><p class="c">\(\begin{bmatrix}9&15\\15&50\end{bmatrix}\)</p><p>By performing Cholesky decomposition, |<i>l</i><sub>22</sub>| of the lower triangular matrix is ______ (<i>in integer</i>).</p>'},
36: {"q": r'<p>Let <i>f</i>(<i>x</i>) be a continuous function defined in [0,2] → ℝ and satisfying the equation \(\displaystyle\int_0^2 f(x)\,[x-f(x)]\,dx=\frac{2}{3}\).</p><p>The value of <i>f</i>(1) is</p>',
     "o": {"C": r"\(\dfrac{1}{2}\)"}},
37: {"q": r'<p>An ordinary differential equation is given below.</p><p class="c">\(x^2\dfrac{d^2y}{dx^2}=6y\)</p><p>Considering <i>a</i> and <i>b</i> as arbitrary constants, the general solution of the equation is</p>'},
38: {"opts": [r"\(\dfrac{AE}{L}\begin{bmatrix}1&1\\1&1\end{bmatrix}\)", r"\(\dfrac{AE}{L}\begin{bmatrix}1&0.5\\0.5&1\end{bmatrix}\)",
             r"\(\dfrac{AE}{L}\begin{bmatrix}1&0\\0&1\end{bmatrix}\)", r"\(\dfrac{AE}{L}\begin{bmatrix}1&-1\\-1&1\end{bmatrix}\)"]},
49: {"sub": [["<i>P</i>2(", "<i>P</i><sub>2</sub>("]]},
50: {"sub": [["<i>rounded off to two </i> <i>decimal places</i></p>", "<i>rounded off to two decimal places</i>).</p>"]]},
}
