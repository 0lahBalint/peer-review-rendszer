export class Course {
  constructor(
    public id: string,
    public name: string,
    public userNeptuns: string[],
    public taskIds: string[]
  ) {}
}

export const courses: Course[] = [
  new Course('C1', 'Bevezetés a programozásba', ['ABC123', 'XYZ789'], ['T1', 'T2']),
  new Course('C2', 'Haladó webfejlesztés', ['ABC123'], ['T3'])
];