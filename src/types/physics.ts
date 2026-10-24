export type TextbookVolume =
  | 'grade8-vol1'
  | 'grade8-vol2'
  | 'grade9-vol1'
  | 'grade9-vol2';

export interface VolumeInfo {
  id: TextbookVolume;
  name: string;
  grade: string;
  term: string;
  description: string;
  chaptersCount: number;
}

export type Apparatus3DType =
  | 'ruler'
  | 'stopwatch'
  | 'thermometer'
  | 'alcohol_burner'
  | 'plane_mirror'
  | 'convex_lens'
  | 'balance'
  | 'spring_dynamometer'
  | 'incline_cart'
  | 'u_tube_manometer'
  | 'lever'
  | 'pulley_system'
  | 'sliding_rheostat'
  | 'ammeter_voltmeter'
  | 'solenoid_magnet'
  | 'horseshoe_magnet'
  | 'general';

export type PhetSimType =
  | 'optics_convex_lens'
  | 'circuit_ohm_law'
  | 'mechanics_lever'
  | 'hooke_spring'
  | 'incline_galileo'
  | 'magnet_induction'
  | 'fluid_pressure'
  | 'thermal_boiling';

export interface FullPepExperiment {
  id: string;
  volume: TextbookVolume;
  volumeName: string;
  chapterNumber: number;
  chapterTitle: string;
  sectionNumber: string;
  sectionTitle: string;
  title: string;
  categoryTag: string; // '实验' | '演示' | '想想做做' | '跨学科实践' | '拓展实验'
  purpose: string; // 验证/目的
  principle: string; // 内容/原理
  apparatus: string[]; // 器材列表
  procedures: string; // 过程
  precautions: string; // 注意事项
  apparatus3DTypes?: Apparatus3DType[];
  phetSimType?: PhetSimType;
}

export type PepExperiment = FullPepExperiment;
