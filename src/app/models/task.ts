export class Task {
  constructor(
    public title: string,
    public description: string,
    public assignedTo: string,
    public priority: string,
    public status: string,
    public createdAt: string,
    public id?: string
  ) {}
}
