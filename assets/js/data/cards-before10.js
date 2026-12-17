/* Раздел «До 10 класса»: пометка существующих карточек + новые формулы 10 класса */
(function () {
  "use strict";

  /* Карточки, которые НЕ входят в программу до 10 класса (11 класс и выше) */
  var NOT_BEFORE_10 = [
    "Логарифм произведения",
    "Логарифм частного",
    "Логарифм степени",
    "Логарифм по основанию в степени",
    "Основное логарифмическое тождество",
    "Переход к новому основанию логарифма",
    "Куб суммы",
    "Куб разности",
    "Сумма кубов",
    "Разность кубов",
    "Показательное уравнение",
    "Логарифмическое уравнение",
    "Уравнение с модулем",
    "Показательное неравенство при a > 1",
    "Показательное неравенство при 0 < a < 1",
    "Логарифмическое неравенство при a > 1",
    "Логарифмическое неравенство при 0 < a < 1",
    "Условие перпендикулярности прямых",
    "Показательная функция",
    "Логарифмическая функция",
    "Симметрия графика относительно прямой x = x₀",
    "Симметрия графика относительно точки (x₀; y₀)",
    "Объём призмы",
    "Объём цилиндра",
    "Объём пирамиды",
    "Объём конуса",
    "Объём шара",
    "Площадь сферы",
    "Площадь поверхности цилиндра",
    "Площадь поверхности конуса",
  ];

  /* Карточки без пометки (не вошедшие в «до 9») получают «before_10» */
  window.CARDS.forEach(function (c) {
    if (!c.c && NOT_BEFORE_10.indexOf(c.t) === -1) c.c = "before_10";
  });

  /* Новые карточки (только для раздела «До 10 класса») */
  var EXTRA = [
    /* ===== Числа и вычисления: корень n-й степени ===== */
    {
      s: "num",
      t: "Корень n-й степени",
      f: "\\sqrt[n]{a}=b\\ \\Leftrightarrow\\ b^{n}=a",
    },
    {
      s: "num",
      t: "Арифметический корень n-й степени",
      f: "\\sqrt[n]{a}\\ge0,\\quad(\\sqrt[n]{a})^{n}=a\\quad(a\\ge0)",
    },
    {
      s: "num",
      t: "Корень нечётной степени из отрицательного числа",
      f: "\\sqrt[2k+1]{-a}=-\\sqrt[2k+1]{a}",
    },
    {
      s: "num",
      t: "Корень чётной степени из степени",
      f: "\\sqrt[2k]{a^{2k}}=|a|",
    },
    {
      s: "num",
      t: "Корень n-й степени из произведения",
      f: "\\sqrt[n]{ab}=\\sqrt[n]{a}\\cdot\\sqrt[n]{b}",
    },
    {
      s: "num",
      t: "Корень n-й степени из частного",
      f: "\\sqrt[n]{\\dfrac{a}{b}}=\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}",
    },
    {
      s: "num",
      t: "Корень n-й степени из степени",
      f: "\\sqrt[n]{a^{k}}=\\left(\\sqrt[n]{a}\\right)^{k}",
    },
    {
      s: "num",
      t: "Корень из корня",
      f: "\\sqrt[m]{\\sqrt[n]{a}}=\\sqrt[mn]{a}",
    },
    {
      s: "num",
      t: "Изменение показателя корня и степени",
      f: "\\sqrt[n]{a^{k}}=\\sqrt[nm]{a^{km}}",
    },

    /* ===== Уравнения и неравенства ===== */
    {
      s: "eq",
      t: "Иррациональное уравнение с корнем чётной степени",
      f: "\\sqrt[2k]{f}=g\\ \\Rightarrow\\ f=g^{2k},\\ g\\ge0",
    },
    {
      s: "eq",
      t: "Тригонометрическое уравнение ctg x = a",
      f: "\\operatorname{ctg}x=a\\ \\Rightarrow\\ x=\\operatorname{arcctg}a+\\pi k,\\ k\\in\\mathbb{Z}",
    },
    {
      s: "eq",
      t: "Частные случаи уравнения sin x = a",
      f: "\\sin x=0:\\ x=\\pi k;\\ \\ \\sin x=1:\\ x=\\dfrac{\\pi}{2}+2\\pi k;\\ \\ \\sin x=-1:\\ x=-\\dfrac{\\pi}{2}+2\\pi k",
    },
    {
      s: "eq",
      t: "Частные случаи уравнения cos x = a",
      f: "\\cos x=0:\\ x=\\dfrac{\\pi}{2}+\\pi k;\\ \\ \\cos x=1:\\ x=2\\pi k;\\ \\ \\cos x=-1:\\ x=\\pi+2\\pi k",
    },

    /* ===== Координаты и функции ===== */
    {
      s: "func",
      t: "Градусы в радианы",
      f: "\\alpha_{\\text{рад}}=\\alpha^{\\circ}\\cdot\\dfrac{\\pi}{180}",
    },
    {
      s: "func",
      t: "Радианы в градусы",
      f: "\\alpha^{\\circ}=\\alpha_{\\text{рад}}\\cdot\\dfrac{180}{\\pi}",
    },
    {
      s: "func",
      t: "Область значений синуса и косинуса",
      f: "-1\\le\\sin\\alpha\\le1,\\quad-1\\le\\cos\\alpha\\le1",
    },
    {
      s: "func",
      t: "Чётность синуса и косинуса",
      f: "\\sin(-\\alpha)=-\\sin\\alpha,\\quad\\cos(-\\alpha)=\\cos\\alpha",
    },
    {
      s: "func",
      t: "Период синуса и косинуса",
      f: "\\sin(\\alpha+2\\pi)=\\sin\\alpha,\\quad\\cos(\\alpha+2\\pi)=\\cos\\alpha",
    },
    {
      s: "func",
      t: "Период тангенса и котангенса",
      f: "\\operatorname{tg}(\\alpha+\\pi)=\\operatorname{tg}\\alpha,\\quad\\operatorname{ctg}(\\alpha+\\pi)=\\operatorname{ctg}\\alpha",
    },
    {
      s: "func",
      t: "Свойства функции y = sin x",
      f: "y=\\sin x:\\ E(y)=[-1;1],\\ T=2\\pi,\\ \\text{нечётная}",
    },
    {
      s: "func",
      t: "Свойства функции y = cos x",
      f: "y=\\cos x:\\ E(y)=[-1;1],\\ T=2\\pi,\\ \\text{чётная}",
    },
    {
      s: "func",
      t: "Свойства функции y = tg x",
      f: "y=\\operatorname{tg}x:\\ x\\neq\\dfrac{\\pi}{2}+\\pi k,\\ T=\\pi,\\ \\text{нечётная}",
    },
    {
      s: "func",
      t: "Свойства функции y = ctg x",
      f: "y=\\operatorname{ctg}x:\\ x\\neq\\pi k,\\ T=\\pi,\\ \\text{нечётная}",
    },
    {
      s: "func",
      t: "Арксинус",
      f: "\\arcsin a\\in\\left[-\\dfrac{\\pi}{2};\\dfrac{\\pi}{2}\\right],\\quad\\sin(\\arcsin a)=a",
    },
    {
      s: "func",
      t: "Арккосинус",
      f: "\\arccos a\\in[0;\\pi],\\quad\\cos(\\arccos a)=a",
    },
    {
      s: "func",
      t: "Арктангенс",
      f: "\\operatorname{arctg}a\\in\\left(-\\dfrac{\\pi}{2};\\dfrac{\\pi}{2}\\right)",
    },
    { s: "func", t: "Арккотангенс", f: "\\operatorname{arcctg}a\\in(0;\\pi)" },
    {
      s: "func",
      t: "Арксинус отрицательного числа",
      f: "\\arcsin(-a)=-\\arcsin a",
    },
    {
      s: "func",
      t: "Арккосинус отрицательного числа",
      f: "\\arccos(-a)=\\pi-\\arccos a",
    },
    {
      s: "func",
      t: "Формулы приведения для π/2 − α",
      f: "\\sin\\left(\\dfrac{\\pi}{2}-\\alpha\\right)=\\cos\\alpha,\\quad\\cos\\left(\\dfrac{\\pi}{2}-\\alpha\\right)=\\sin\\alpha",
    },
    {
      s: "func",
      t: "Формулы приведения для π/2 + α",
      f: "\\sin\\left(\\dfrac{\\pi}{2}+\\alpha\\right)=\\cos\\alpha,\\quad\\cos\\left(\\dfrac{\\pi}{2}+\\alpha\\right)=-\\sin\\alpha",
    },
    {
      s: "func",
      t: "Формулы приведения для π + α",
      f: "\\sin(\\pi+\\alpha)=-\\sin\\alpha,\\quad\\cos(\\pi+\\alpha)=-\\cos\\alpha",
    },
    {
      s: "func",
      t: "Тангенс двойного угла",
      f: "\\operatorname{tg}2\\alpha=\\dfrac{2\\operatorname{tg}\\alpha}{1-\\operatorname{tg}^{2}\\alpha}",
    },
    {
      s: "func",
      t: "Косинус двойного угла через косинус",
      f: "\\cos2\\alpha=2\\cos^{2}\\alpha-1",
    },
    {
      s: "func",
      t: "Косинус двойного угла через синус",
      f: "\\cos2\\alpha=1-2\\sin^{2}\\alpha",
    },
    {
      s: "func",
      t: "Разность синусов в произведение",
      f: "\\sin\\alpha-\\sin\\beta=2\\sin\\dfrac{\\alpha-\\beta}{2}\\cos\\dfrac{\\alpha+\\beta}{2}",
    },
    {
      s: "func",
      t: "Разность косинусов в произведение",
      f: "\\cos\\alpha-\\cos\\beta=-2\\sin\\dfrac{\\alpha+\\beta}{2}\\sin\\dfrac{\\alpha-\\beta}{2}",
    },

    /* ----- Производная ----- */
    {
      s: "func",
      t: "Определение производной",
      f: "f'(x_{0})=\\lim_{\\Delta x\\to0}\\dfrac{f(x_{0}+\\Delta x)-f(x_{0})}{\\Delta x}",
    },
    { s: "func", t: "Производная постоянной", f: "C'=0" },
    { s: "func", t: "Производная степенной функции", f: "(x^{n})'=nx^{n-1}" },
    {
      s: "func",
      t: "Производная квадратного корня",
      f: "(\\sqrt{x})'=\\dfrac{1}{2\\sqrt{x}}",
    },
    {
      s: "func",
      t: "Производная функции 1/x",
      f: "\\left(\\dfrac{1}{x}\\right)'=-\\dfrac{1}{x^{2}}",
    },
    { s: "func", t: "Производная синуса", f: "(\\sin x)'=\\cos x" },
    { s: "func", t: "Производная косинуса", f: "(\\cos x)'=-\\sin x" },
    {
      s: "func",
      t: "Производная тангенса",
      f: "(\\operatorname{tg}x)'=\\dfrac{1}{\\cos^{2}x}",
    },
    {
      s: "func",
      t: "Производная котангенса",
      f: "(\\operatorname{ctg}x)'=-\\dfrac{1}{\\sin^{2}x}",
    },
    { s: "func", t: "Производная суммы и разности", f: "(u\\pm v)'=u'\\pm v'" },
    {
      s: "func",
      t: "Производная произведения на число",
      f: "(Cu)'=C\\cdot u'",
    },
    { s: "func", t: "Производная произведения", f: "(uv)'=u'v+uv'" },
    {
      s: "func",
      t: "Производная частного",
      f: "\\left(\\dfrac{u}{v}\\right)'=\\dfrac{u'v-uv'}{v^{2}}",
    },
    {
      s: "func",
      t: "Производная сложной функции",
      f: "(f(g(x)))'=f'(g(x))\\cdot g'(x)",
    },
    { s: "func", t: "Производная f(kx + b)", f: "(f(kx+b))'=k\\cdot f'(kx+b)" },
    {
      s: "func",
      t: "Геометрический смысл производной",
      f: "f'(x_{0})=k=\\operatorname{tg}\\alpha",
    },
    {
      s: "func",
      t: "Уравнение касательной к графику функции",
      f: "y=f(x_{0})+f'(x_{0})(x-x_{0})",
    },
    {
      s: "func",
      t: "Признак возрастания функции",
      f: "f'(x)>0\\ \\Rightarrow\\ f\\ \\text{возрастает}",
    },
    {
      s: "func",
      t: "Признак убывания функции",
      f: "f'(x)<0\\ \\Rightarrow\\ f\\ \\text{убывает}",
    },
    {
      s: "func",
      t: "Достаточное условие максимума",
      f: "f'\\ \\text{меняет знак с}\\ +\\ \\text{на}\\ -\\ \\Rightarrow\\ x_{\\max}",
    },
    {
      s: "func",
      t: "Достаточное условие минимума",
      f: "f'\\ \\text{меняет знак с}\\ -\\ \\text{на}\\ +\\ \\Rightarrow\\ x_{\\min}",
    },
    {
      s: "func",
      t: "Наибольшее и наименьшее значения на отрезке",
      f: "\\text{сравнить}\\ f(a),\\ f(b),\\ f(x_{k}),\\ \\text{где}\\ f'(x_{k})=0",
    },
    {
      s: "func",
      t: "Механический смысл производной",
      f: "v(t)=s'(t),\\quad a(t)=v'(t)",
    },

    /* ===== Геометрия: стереометрия ===== */
    {
      s: "geo",
      t: "Транзитивность параллельности прямых в пространстве",
      f: "a\\parallel b,\\ b\\parallel c\\ \\Rightarrow\\ a\\parallel c",
    },
    {
      s: "geo",
      t: "Признак параллельности прямой и плоскости",
      f: "a\\parallel b,\\ b\\subset\\alpha\\ \\Rightarrow\\ a\\parallel\\alpha",
    },
    {
      s: "geo",
      t: "Признак параллельности плоскостей",
      f: "a\\parallel\\beta,\\ b\\parallel\\beta,\\ a\\cap b\\ \\Rightarrow\\ \\alpha\\parallel\\beta",
    },
    {
      s: "geo",
      t: "Признак перпендикулярности прямой и плоскости",
      f: "a\\perp b,\\ a\\perp c,\\ b\\cap c\\ \\Rightarrow\\ a\\perp\\alpha",
    },
    {
      s: "geo",
      t: "Признак перпендикулярности плоскостей",
      f: "a\\subset\\alpha,\\ a\\perp\\beta\\ \\Rightarrow\\ \\alpha\\perp\\beta",
    },
    {
      s: "geo",
      t: "Теорема о трёх перпендикулярах",
      f: "a\\perp l\\ \\Leftrightarrow\\ a_{1}\\perp l\\quad(a_{1}\\ \\text{— проекция наклонной}\\ a)",
    },
    {
      s: "geo",
      t: "Перпендикуляр, наклонная и проекция",
      f: "l^{2}=h^{2}+m^{2}",
    },
    {
      s: "geo",
      t: "Угол между прямой и плоскостью",
      f: "\\sin\\varphi=\\dfrac{h}{l}",
    },
    {
      s: "geo",
      t: "Диагональ прямоугольного параллелепипеда",
      f: "d^{2}=a^{2}+b^{2}+c^{2}",
    },
    { s: "geo", t: "Диагональ куба", f: "d=a\\sqrt{3}" },
  ];

  EXTRA.forEach(function (c) {
    c.c = "before_10_only";
  });
  window.CARDS = window.CARDS.concat(EXTRA);
})();
