import { Client } from '../domain/client.entity'

export class ClientService {
  private clients: Client[] = []

  addClient(client: Client) {
    this.clients.push(client)
  }

  listPremium() {
    return this.clients.filter(c => c.isPremium())
  }
}
