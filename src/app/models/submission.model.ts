export class Submission3 {
	constructor(
		public id: string,
		public userNeptun: string,
		public taskId: string,
		public submittedContent: string,
	) {}
}

export const submissions: Submission3[] = [
	new Submission3('S1', 'ABC123', 'T1', 'Első feladat megoldása'),
	new Submission3('S2', 'XYZ789', 'T2', 'Második feladat megoldása'),
	new Submission3('S3', 'XYZ789', 'T1', 'Első feladat másik megoldása'),
	new Submission3('S4', 'ABC123', 'T2', 'Második feladat másik megoldása'),
	new Submission3('S5', 'ABC123', 'T3', 'Harmadik feladat megoldása'),
	new Submission3('S6', 'XYZ789', 'T3', 'Harmadik feladat másik megoldása'),
	new Submission3('S7', 'QWE456', 'T1', 'Első feladat harmadik megoldása'),
	new Submission3('S8', 'QWE456', 'T2', 'Második feladat harmadik megoldása'),
	new Submission3('S9', 'QWE456', 'T3', 'Harmadik feladat harmadik megoldása')
];
