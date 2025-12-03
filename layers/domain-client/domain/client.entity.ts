export class Client {
  constructor(public id: number, public name: string) {}

  isPremium() {
    return this.name.endsWith('VIP')
  }
}
