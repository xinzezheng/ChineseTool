export interface DaofaLesson {
  id: string;
  lessonNumber: number;
  title: string;
  unitTitle?: string;
  gradeSemester?: string;
}

export interface DaofaChoiceOption {
  letter: string;
  text: string;
}

export interface DaofaChoiceItem {
  id: string;
  lessonId: string;
  lessonNumber: number;
  lessonTitle?: string;
  prompt: string; // 易混淆提示 / 知识点题干
  options: DaofaChoiceOption[];
  correctAnswer?: string; // 正确答案 (如 'A', 'B', 'C', 'D')
  explanation?: string; // 易混易错解析与知识点辨析
}

// 初始数据为空，等待用户提供具体课程目录与易混选择题
export const INITIAL_DAOFA_LESSONS: DaofaLesson[] = [];

export const INITIAL_DAOFA_ITEMS: DaofaChoiceItem[] = [];
