export interface ReviewAspect {
	description: string;
	maxScore: number;
}

export class Task {
	constructor(
		public id: string,
		public name: string,
		public deadline: Date,
		public reviewDeadline: Date,
		public reviewCount: number,
		public reviewAspects: ReviewAspect[],
		public minScore: number
	) {}
}

export const tasks: Task[] = [
  new Task('T1', 'Első feladat', new Date('2024-12-01'), new Date('2024-12-10'), 2,[
    { description: 'Kód minősége', maxScore: 50 }], 40),
  new Task('T2', 'Második feladat', new Date('2024-12-05'), new Date('2024-12-15'), 3,[
    { description: 'Dokumentáció', maxScore: 30 }], 20),
  new Task('T3', 'Harmadik feladat', new Date('2024-12-10'), new Date('2024-12-20'), 2,[
    { description: 'Funkcionalitás', maxScore: 70 }], 50)
];
