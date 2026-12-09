import type { ISubscriptionRepository } from '@/application/repositories/subscription.repository.interface';

export class MockSubscriptionRepository implements ISubscriptionRepository {
  private readonly _subscriptions: string[];

  constructor() {
    this._subscriptions = [];
  }

  async createSubscription(email: string): Promise<void> {
    await Promise.resolve();
    this._subscriptions.push(email);
  }

  async getSubscriptionByEmail(email: string): Promise<boolean> {
    await Promise.resolve();
    return this._subscriptions.includes(email);
  }

  async getAllSubscriptions(): Promise<string[]> {
    await Promise.resolve();
    return this._subscriptions;
  }
}
