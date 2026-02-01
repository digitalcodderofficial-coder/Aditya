
export interface LabelData {
  id: string;
  name1: string;
  name2: string;
  isSingleName: boolean;
  quantity: number;
}

export interface LabelStyle {
  id: string;
  name: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  accentFont: string;
  borderColor: string;
}

export interface AppState {
  rawInput: string;
  parsedLabels: LabelData[];
  selectedStyleId: string;
  eventDate: string;
  eventTitle: string;
}