export interface ReviewScore {
	question: string;
	score: number;
}

export class Review {
	constructor(
		public id: string,
		public submissionId: string,
		public reviewerNeptun: string,
		public scores: ReviewScore[]
	) {}
}

export const reviews: Review[] = [
	new Review('R1', 'S1', 'XYZ789', [
		{ question: 'Frontend', score: 10 },
		{ question: 'Backend', score: 9 },
		{ question: 'Kódminőség', score: 8 }
	]),
	new Review('R2', 'S2', 'ABC123', [
		{ question: 'Frontend', score: 9 },
		{ question: 'Backend', score: 10 },
		{ question: 'Kódminőség', score: 10 }
	]),
	new Review('R3', 'S2', 'ABC123', [
		{ question: 'Frontend', score: 9 },
		{ question: 'Backend', score: 10 },
		{ question: 'Kódminőség', score: 10 }
	])
];

