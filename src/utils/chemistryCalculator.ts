// 中国初中化学常用相对原子质量与通用化学式解析器
export interface ElementMassInfo {
  symbol: string;
  name: string;
  atomicMass: number; // 相对原子质量 Ar
  count: number; // 分子中该原子个数
  totalMass: number; // Ar * count
  massFraction: number; // 质量分数百分比 (0-100)
}

export interface ParsedMolecule {
  originalFormula: string;
  cleanFormula: string;
  coefficient: number; // 计量系数，例如 2H2O 中的 2
  relativeMolecularMass: number; // 单个分子的 Mr
  formulaMass: number; // 包含系数的总式量 (coefficient * Mr)
  elements: ElementMassInfo[];
  massRatioString: string; // 元素质量比，如 m(H) : m(O) = 1 : 8
  calculationSteps: string; // 计算过程算式，如 1×2 + 16×1 = 18
}

export interface EquationSubstance {
  raw: string; // 原字符串，如 "2H₂"
  formula: string; // 去掉系数后的化学式，如 "H₂O"
  coefficient: number; // 系数，如 2
  parsed: ParsedMolecule;
  role: 'reactant' | 'product';
  actualMass?: number; // 实际质量 (克 g)
}

export interface ParsedEquation {
  rawEquation: string;
  condition?: string; // 反应条件，如 "点燃", "加热"
  reactants: EquationSubstance[];
  products: EquationSubstance[];
  isBalanced?: boolean;
}

// 初中教材标准相对原子质量 (常规考试取整或保留0.5，例如 Cl=35.5, Cu=64)
export const ATOMIC_MASSES: Record<string, { mass: number; name: string }> = {
  H: { mass: 1, name: '氢' },
  He: { mass: 4, name: '氦' },
  Li: { mass: 7, name: '锂' },
  Be: { mass: 9, name: '铍' },
  B: { mass: 11, name: '硼' },
  C: { mass: 12, name: '碳' },
  N: { mass: 14, name: '氮' },
  O: { mass: 16, name: '氧' },
  F: { mass: 19, name: '氟' },
  Ne: { mass: 20, name: '氖' },
  Na: { mass: 23, name: '钠' },
  Mg: { mass: 24, name: '镁' },
  Al: { mass: 27, name: '铝' },
  Si: { mass: 28, name: '硅' },
  P: { mass: 31, name: '磷' },
  S: { mass: 32, name: '硫' },
  Cl: { mass: 35.5, name: '氯' },
  Ar: { mass: 40, name: '氩' },
  K: { mass: 39, name: '钾' },
  Ca: { mass: 40, name: '钙' },
  Sc: { mass: 45, name: '钪' },
  Ti: { mass: 48, name: '钛' },
  V: { mass: 51, name: '钒' },
  Cr: { mass: 52, name: '铬' },
  Mn: { mass: 55, name: '锰' },
  Fe: { mass: 56, name: '铁' },
  Co: { mass: 59, name: '钴' },
  Ni: { mass: 59, name: '镍' },
  Cu: { mass: 64, name: '铜' },
  Zn: { mass: 65, name: '锌' },
  Ga: { mass: 70, name: '镓' },
  Ge: { mass: 73, name: '锗' },
  As: { mass: 75, name: '砷' },
  Se: { mass: 79, name: '硒' },
  Br: { mass: 80, name: '溴' },
  Kr: { mass: 84, name: '氪' },
  Rb: { mass: 85.5, name: '铷' },
  Sr: { mass: 88, name: '锶' },
  Ag: { mass: 108, name: '银' },
  Cd: { mass: 112, name: '镉' },
  In: { mass: 115, name: '铟' },
  Sn: { mass: 119, name: '锡' },
  Sb: { mass: 122, name: '锑' },
  I: { mass: 127, name: '碘' },
  Xe: { mass: 131, name: '氙' },
  Cs: { mass: 133, name: '铯' },
  Ba: { mass: 137, name: '钡' },
  W: { mass: 184, name: '钨' },
  Pt: { mass: 195, name: '铂' },
  Au: { mass: 197, name: '金' },
  Hg: { mass: 201, name: '汞' },
  Pb: { mass: 207, name: '铅' },
  Bi: { mass: 209, name: '铋' },
  U: { mass: 238, name: '铀' },
};

// 下标数字映射表
const SUBSCRIPT_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
};

// 标准化化学式字符串：将Unicode下标转成普通数字，去掉空格、气体沉淀箭头
export function normalizeFormula(input: string): string {
  let str = input.trim();
  // 转换下标
  str = str.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (m) => SUBSCRIPT_MAP[m] || m);
  // 去掉气体沉淀符号
  str = str.replace(/[↑↓]/g, '');
  // 去除多余括号外的空格
  str = str.replace(/\s+/g, '');
  return str;
}

// 最大公约数辅助函数
function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

// 解析化学式原子组成 (递归处理括号与结晶水)
export function parseChemicalFormula(rawInput: string): ParsedMolecule | null {
  const normalized = normalizeFormula(rawInput);
  if (!normalized) return null;

  // 匹配前置系数，如 2H2O 中的 2
  const coeffMatch = normalized.match(/^(\d+)(.*)$/);
  let coefficient = 1;
  let formulaStr = normalized;
  if (coeffMatch && coeffMatch[2] && /^[A-Z(]/.test(coeffMatch[2])) {
    coefficient = parseInt(coeffMatch[1], 10);
    formulaStr = coeffMatch[2];
  }

  // 检查是否含有结晶水，如 CuSO4·5H2O 或 CuSO4.5H2O
  const dotParts = formulaStr.split(/[·•.]/);
  const elementCounts: Record<string, number> = {};

  const parsePart = (subStr: string, multiplier: number) => {
    // 递归处理括号
    const regex = /\(([^()]+)\)(\d*)|\[([^\[\]]+)\](\d*)|([A-Z][a-z]*)(\d*)/g;
    let match;
    let lastIndex = 0;

    // 简单分词解析
    let i = 0;
    while (i < subStr.length) {
      if (subStr[i] === '(' || subStr[i] === '[') {
        const closeChar = subStr[i] === '(' ? ')' : ']';
        let depth = 1;
        let j = i + 1;
        while (j < subStr.length && depth > 0) {
          if (subStr[j] === subStr[i]) depth++;
          else if (subStr[j] === closeChar) depth--;
          j++;
        }
        const innerContent = subStr.substring(i + 1, j - 1);
        let countStr = '';
        while (j < subStr.length && /\d/.test(subStr[j])) {
          countStr += subStr[j];
          j++;
        }
        const groupMultiplier = (countStr ? parseInt(countStr, 10) : 1) * multiplier;
        parsePart(innerContent, groupMultiplier);
        i = j;
      } else {
        const elemMatch = subStr.substring(i).match(/^([A-Z][a-z]*)(\d*)/);
        if (elemMatch) {
          const sym = elemMatch[1];
          const cnt = (elemMatch[2] ? parseInt(elemMatch[2], 10) : 1) * multiplier;
          elementCounts[sym] = (elementCounts[sym] || 0) + cnt;
          i += elemMatch[0].length;
        } else {
          // 未识别字符直接跳过
          i++;
        }
      }
    }
  };

  // 主体部分
  parsePart(dotParts[0], 1);

  // 结晶水部分，如 5H2O
  for (let p = 1; p < dotParts.length; p++) {
    const part = dotParts[p];
    const waterMatch = part.match(/^(\d*)(.*)$/);
    if (waterMatch) {
      const waterCoeff = waterMatch[1] ? parseInt(waterMatch[1], 10) : 1;
      parsePart(waterMatch[2] || 'H2O', waterCoeff);
    }
  }

  // 计算相对分子质量
  const elements: ElementMassInfo[] = [];
  let totalMr = 0;
  const calcStepParts: string[] = [];

  for (const [sym, count] of Object.entries(elementCounts)) {
    const atomData = ATOMIC_MASSES[sym] || { mass: 1, name: sym };
    const subtotal = atomData.mass * count;
    totalMr += subtotal;
    elements.push({
      symbol: sym,
      name: atomData.name,
      atomicMass: atomData.mass,
      count,
      totalMass: subtotal,
      massFraction: 0, // 稍后计算
    });

    if (count === 1) {
      calcStepParts.push(`${atomData.mass}`);
    } else {
      calcStepParts.push(`${atomData.mass}×${count}`);
    }
  }

  if (elements.length === 0 || totalMr === 0) {
    return null;
  }

  // 计算各元素质量分数百分比
  elements.forEach((el) => {
    el.massFraction = Number(((el.totalMass / totalMr) * 100).toFixed(2));
  });

  // 计算化简后的质量比 (如 2:16 化为 1:8)
  const massRatioString = (() => {
    if (elements.length <= 1) return `100% 单一元素 ${elements[0]?.name || ''}`;
    // 找出所有元素质量的共同因子
    const masses = elements.map((e) => Math.round(e.totalMass * 10)); // 防止小数如 35.5
    let currentGcd = masses[0];
    for (let i = 1; i < masses.length; i++) {
      currentGcd = gcd(currentGcd, masses[i]);
    }
    const ratioParts = elements.map((e) => {
      const simplified = Math.round(e.totalMass * 10) / currentGcd;
      return `${e.symbol}(${e.name}) : ${simplified % 1 === 0 ? simplified : simplified.toFixed(1)}`;
    });
    return ratioParts.join(' = ').replace(/ = /g, ' : ');
  })();

  const calculationSteps = `${calcStepParts.join(' + ')} = ${totalMr}`;

  return {
    originalFormula: rawInput,
    cleanFormula: formulaStr,
    coefficient,
    relativeMolecularMass: totalMr,
    formulaMass: totalMr * coefficient,
    elements,
    massRatioString,
    calculationSteps,
  };
}

// 解析完整的化学反应方程式，如 "2H2 + O2 ===(点燃)=== 2H2O"
export function parseChemicalEquation(eqString: string): ParsedEquation | null {
  const trimmed = eqString.trim();
  if (!trimmed) return null;

  // 提取反应条件，如 ===(点燃)=== 或 ===点燃=== 或 →[加热]
  let condition = '';
  let splitRegex = /===|==|=>|=|->|→/;

  const conditionMatch = trimmed.match(
    /(?:===|==|=|->|→)(?:\[|\(|（|【)(.*?)(?:\]|\)|）|】)(?:===|==|=|->|→)/
  );
  if (conditionMatch) {
    condition = conditionMatch[1];
    splitRegex = new RegExp(conditionMatch[0]);
  } else {
    // 检查是否有直接包含汉字的条件，如 ===点燃===
    const condInline = trimmed.match(/(?:===|==|=|->|→)([\u4e00-\u9fa5A-Za-z0-9△]+)(?:===|==|=|->|→)/);
    if (condInline) {
      condition = condInline[1];
      splitRegex = new RegExp(condInline[0]);
    }
  }

  const sides = trimmed.split(splitRegex);
  if (sides.length !== 2) {
    return null;
  }

  const parseSide = (sideStr: string, role: 'reactant' | 'product'): EquationSubstance[] => {
    const parts = sideStr.split('+');
    const result: EquationSubstance[] = [];
    for (const p of parts) {
      const cleanP = p.trim();
      if (!cleanP) continue;
      const parsed = parseChemicalFormula(cleanP);
      if (parsed) {
        result.push({
          raw: cleanP,
          formula: parsed.cleanFormula,
          coefficient: parsed.coefficient,
          parsed,
          role,
        });
      }
    }
    return result;
  };

  const reactants = parseSide(sides[0], 'reactant');
  const products = parseSide(sides[1], 'product');

  if (reactants.length === 0 || products.length === 0) {
    return null;
  }

  return {
    rawEquation: trimmed,
    condition,
    reactants,
    products,
  };
}

// 根据已知某一物质的实际质量，计算化学方程式中其他所有物质及原子的实际质量
export function calculateStoichiometricMasses(
  equation: ParsedEquation,
  knownSubstanceIndex: number, // 在 reactants 或 products 中的全局索引
  knownMassValue: number // 已知物质质量数值 (默认单位 g)
): {
  substances: {
    name: string;
    formula: string;
    coefficient: number;
    mr: number;
    formulaMass: number; // coefficient * mr
    role: 'reactant' | 'product';
    isKnown: boolean;
    actualMass: number; // 实际质量 (克)
    elementBreakdown: {
      symbol: string;
      name: string;
      actualMass: number; // 该元素在此物质中所占实际质量
      massFraction: number;
    }[];
  }[];
  totalReactantMass: number;
  totalProductMass: number;
  lawOfConservationCheck: boolean;
} {
  const allSubstances = [...equation.reactants, ...equation.products];
  const target = allSubstances[knownSubstanceIndex] || allSubstances[0];
  const targetFormulaMass = target.parsed.formulaMass;

  // 比例因子 k = 已知实际质量 / (该物质系数 * 相对分子质量)
  const k = knownMassValue / targetFormulaMass;

  let totalReactantMass = 0;
  let totalProductMass = 0;

  const substances = allSubstances.map((sub, idx) => {
    const isKnown = idx === knownSubstanceIndex;
    const actualMass = Number((sub.parsed.formulaMass * k).toFixed(4));

    if (sub.role === 'reactant') {
      totalReactantMass += actualMass;
    } else {
      totalProductMass += actualMass;
    }

    // 细分该物质中每个元素的实际质量 = 实际质量 * 元素质量分数
    const elementBreakdown = sub.parsed.elements.map((el) => {
      const elMass = Number(((actualMass * el.totalMass) / sub.parsed.relativeMolecularMass).toFixed(4));
      return {
        symbol: el.symbol,
        name: el.name,
        actualMass: elMass,
        massFraction: el.massFraction,
      };
    });

    return {
      name: sub.formula,
      formula: sub.formula,
      coefficient: sub.coefficient,
      mr: sub.parsed.relativeMolecularMass,
      formulaMass: sub.parsed.formulaMass,
      role: sub.role,
      isKnown,
      actualMass,
      elementBreakdown,
    };
  });

  return {
    substances,
    totalReactantMass: Number(totalReactantMass.toFixed(4)),
    totalProductMass: Number(totalProductMass.toFixed(4)),
    lawOfConservationCheck: Math.abs(totalReactantMass - totalProductMass) < 0.05,
  };
}
