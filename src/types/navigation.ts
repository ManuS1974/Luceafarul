export type GenezaSubTab = 'variante-trei' | 'perpessicius' | 'diferente' | 'maiorescu';

export type PassageTarget =
  | { section: 'poem'; stanzaNumber: number; label: string }
  | { section: 'structura'; tablouId: 1 | 2 | 3 | 4 | 5; anchorId?: string; label: string }
  | {
      section: 'analiza';
      topicId: string;
      genezaSubTab?: GenezaSubTab;
      anchorId?: string;
      label: string;
    };
