"use strict";
class Account {
    constructor(id, balance) {
        this.id = id;
        this.balance = balance;
    }
    showBalance() {
        console.log(this.balance);
    }
}
new Account(1, 50).showBalance();
