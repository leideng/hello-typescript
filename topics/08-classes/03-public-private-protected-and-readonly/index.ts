class Account {
  readonly id: number;
  private balance: number;

  constructor(id: number, balance: number) {
    this.id = id;
    this.balance = balance;
  }

  showBalance(): void {
    console.log(this.balance);
  }
}

new Account(1, 50).showBalance();
