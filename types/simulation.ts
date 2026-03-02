export type Metrics = {
  wealth: number;
  happiness: number;
  health: number;
  influence: number;
};

export type Choice = {
  id: string;
  text: string;
  impact: Partial<Metrics>;
};

export type SimulationNode = {
  id: string;
  year: number;
  title: string;
  description: string;
  choices: Choice[];
  parentId?: string;
};

export type Simulation = {
  id: string;
  userId?: string;
  scenario: string;
  createdAt: string;
  currentState: string;
  metrics: Metrics;
};
