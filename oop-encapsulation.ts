class BankAccount {
  private balance: number = 2000; //balance là private nên bị hiden

  deposit(amount: number) {
    if (amount > 0) {
      this.balance += amount;
    }
  }

  getBalance() {
    return this.balance;
  }
}
const account = new BankAccount();

account.deposit(100);
console.log(account.getBalance()); // 100

// account.balance = 1000; ❌ Lỗi vì balance là private