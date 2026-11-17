/**
 * 安全表达式求值引擎 (Recursive Descent Expression Parser)
 * 职责：严格自实现递归下降词法与语法分析，杜绝 eval 与 new Function
 * 支持 +, -, *, /, ^, 括号, 负号, 常见数学函数与变量代入
 */

type TokenType = 'NUMBER' | 'IDENT' | 'OP' | 'LPAREN' | 'RPAREN' | 'COMMA' | 'EOF';

interface Token {
  type: TokenType;
  value: string | number;
  pos: number;
}

export function tokenize(expr: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < expr.length) {
    const ch = expr[i];

    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (ch === '(') {
      tokens.push({ type: 'LPAREN', value: '(', pos: i++ });
      continue;
    }
    if (ch === ')') {
      tokens.push({ type: 'RPAREN', value: ')', pos: i++ });
      continue;
    }
    if (ch === ',') {
      tokens.push({ type: 'COMMA', value: ',', pos: i++ });
      continue;
    }

    if (['+', '-', '*', '/', '^'].includes(ch)) {
      tokens.push({ type: 'OP', value: ch, pos: i++ });
      continue;
    }

    // 数字字面量
    if (/\d|\./.test(ch)) {
      let numStr = '';
      const start = i;
      while (i < expr.length && /[\d.]/.test(expr[i])) {
        numStr += expr[i++];
      }
      const val = parseFloat(numStr);
      if (isNaN(val)) {
        throw new Error(`数字格式错误：${numStr}`);
      }
      tokens.push({ type: 'NUMBER', value: val, pos: start });
      continue;
    }

    // 标识符（函数名、变量名、常量名）
    if (/[a-zA-Z_\u4e00-\u9fa5]/.test(ch)) {
      let ident = '';
      const start = i;
      while (i < expr.length && /[a-zA-Z0-9_\u4e00-\u9fa5]/.test(expr[i])) {
        ident += expr[i++];
      }
      tokens.push({ type: 'IDENT', value: ident, pos: start });
      continue;
    }

    throw new Error(`未知字符：${ch}（位置 ${i}）`);
  }

  tokens.push({ type: 'EOF', value: '', pos: i });
  return tokens;
}

export class ExpressionParser {
  private tokens: Token[];
  private cursor = 0;
  private vars: Record<string, number>;

  constructor(expr: string, vars: Record<string, number> = {}) {
    this.tokens = tokenize(expr);
    this.vars = vars;
  }

  private peek(): Token {
    return this.tokens[this.cursor] || { type: 'EOF', value: '', pos: 0 };
  }

  private consume(): Token {
    return this.tokens[this.cursor++];
  }

  public parse(): number {
    this.cursor = 0;
    const res = this.parseExpression();
    if (this.peek().type !== 'EOF') {
      throw new Error(`表达式有多余未解析内容：${this.peek().value}`);
    }
    return res;
  }

  // Expression: Term (('+' | '-') Term)*
  private parseExpression(): number {
    let left = this.parseTerm();
    while (this.peek().type === 'OP' && (this.peek().value === '+' || this.peek().value === '-')) {
      const op = this.consume().value;
      const right = this.parseTerm();
      if (op === '+') left += right;
      else left -= right;
    }
    return left;
  }

  // Term: Factor (('*' | '/') Factor)*
  private parseTerm(): number {
    let left = this.parsePower();
    while (this.peek().type === 'OP' && (this.peek().value === '*' || this.peek().value === '/')) {
      const op = this.consume().value;
      const right = this.parsePower();
      if (op === '*') left *= right;
      else {
        if (Math.abs(right) < 1e-12) throw new Error('除数不能为零');
        left /= right;
      }
    }
    return left;
  }

  // Power: Factor ('^' Factor)*
  private parsePower(): number {
    const base = this.parsePrimary();
    if (this.peek().type === 'OP' && this.peek().value === '^') {
      this.consume();
      const exp = this.parsePower();
      return Math.pow(base, exp);
    }
    return base;
  }

  // Primary: Number | Ident | FunctionCall | '(' Expression ')' | unary '-'
  private parsePrimary(): number {
    const tok = this.peek();

    // 一元负号与正号
    if (tok.type === 'OP' && tok.value === '-') {
      this.consume();
      return -this.parsePrimary();
    }
    if (tok.type === 'OP' && tok.value === '+') {
      this.consume();
      return this.parsePrimary();
    }

    if (tok.type === 'NUMBER') {
      this.consume();
      return tok.value as number;
    }

    if (tok.type === 'LPAREN') {
      this.consume();
      const val = this.parseExpression();
      if (this.peek().type !== 'RPAREN') {
        throw new Error('缺少匹配的右括号 )');
      }
      this.consume();
      return val;
    }

    if (tok.type === 'IDENT') {
      const name = String(tok.value).toLowerCase();
      this.consume();

      // 判断是否是函数调用: func(...)
      if (this.peek().type === 'LPAREN') {
        this.consume();
        const args: number[] = [];
        if (this.peek().type !== 'RPAREN') {
          args.push(this.parseExpression());
          while (this.peek().type === 'COMMA') {
            this.consume();
            args.push(this.parseExpression());
          }
        }
        if (this.peek().type !== 'RPAREN') {
          throw new Error(`函数 ${name} 缺少右括号 )`);
        }
        this.consume();
        return this.evalFunction(name, args);
      }

      // 常量
      if (name === 'pi' || name === 'π') return Math.PI;
      if (name === 'e') return Math.E;

      // 变量查询
      const originalIdent = String(tok.value);
      if (originalIdent in this.vars) {
        return this.vars[originalIdent];
      }
      if (name in this.vars) {
        return this.vars[name];
      }

      throw new Error(`未定义的变量或参数：${originalIdent}`);
    }

    throw new Error(`意外语法符号：${tok.value || 'EOF'}`);
  }

  private evalFunction(fn: string, args: number[]): number {
    const x = args[0] || 0;
    switch (fn) {
      case 'sin':
        return Math.sin(x);
      case 'cos':
        return Math.cos(x);
      case 'tan':
        return Math.tan(x);
      case 'asin':
      case 'arcsin':
        return Math.asin(x);
      case 'acos':
      case 'arccos':
        return Math.acos(x);
      case 'atan':
      case 'arctan':
        return Math.atan(x);
      case 'sqrt':
        if (x < 0) throw new Error('平方根被开方数不能为负数');
        return Math.sqrt(x);
      case 'abs':
        return Math.abs(x);
      case 'ln':
        if (x <= 0) throw new Error('对数真数必须大于零');
        return Math.log(x);
      case 'log':
      case 'log10':
        if (x <= 0) throw new Error('对数真数必须大于零');
        return Math.log10(x);
      case 'exp':
        return Math.exp(x);
      case 'round':
        return Math.round(x);
      case 'floor':
        return Math.floor(x);
      case 'ceil':
        return Math.ceil(x);
      default:
        throw new Error(`不支持的数学函数：${fn}`);
    }
  }
}

/**
 * 安全计算表达式的值
 */
export function evaluateExpression(expr: string, vars: Record<string, number> = {}): number {
  const parser = new ExpressionParser(expr, vars);
  return parser.parse();
}
