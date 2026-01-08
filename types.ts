
export interface ColorAnalysis {
  skinTone: string;
  skinToneDescription: string;
  faceShape: string;
  seasonType: string;
  recommendations: {
    clothingColors: string[];
    clothingColorReason: string;
    jewelryColor: string;
    jewelryShape: string;
    earringShape: string;
    hairstyles: string[];
    makeupTips: string;
  };
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
  EDITING = 'EDITING'
}
