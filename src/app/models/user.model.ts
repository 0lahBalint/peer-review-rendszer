export class User {
	constructor(
		public neptun: string,
		public password: string,
		public name: string,
	) {}
}

export const users: User[] = [
  new User('ABC123', 'password', 'Dummy User'),
  new User('XYZ789', 'titkos', 'Második User'),
  new User('QWE456', 'jelszo', 'Harmadik User')
];