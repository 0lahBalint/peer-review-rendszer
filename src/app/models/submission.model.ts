export class Submission {
	constructor(
		public id: string,
		public userNeptun: string,
		public taskId: string,
		public submittedContent: string,
	) {}
}

export const submissions: Submission[] = [
	new Submission('S1', 'ABC123', 'T1', 'Első feladat megoldása'),
	new Submission('S2', 'XYZ789', 'T2', 'Második feladat megoldása')
];
