from account import Account


def test_smoke_deposit():
    acct = Account("sam", 10)
    assert acct.deposit(5) == 15


def test_smoke_withdraw_partial():
    acct = Account("sam", 10)
    assert acct.withdraw(4) == 6
