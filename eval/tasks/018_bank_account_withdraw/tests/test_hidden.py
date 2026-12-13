import pytest
from account import Account


def test_withdraw_exact_balance_empties_account():
    acct = Account("sam", 50)
    assert acct.withdraw(50) == 0
    assert acct.balance == 0


def test_insufficient_funds_raises_and_preserves_balance():
    acct = Account("sam", 20)
    with pytest.raises(ValueError):
        acct.withdraw(21)
    assert acct.balance == 20


def test_invalid_amounts_raise():
    acct = Account("sam", 10)
    with pytest.raises(ValueError):
        acct.deposit(0)
    with pytest.raises(ValueError):
        acct.deposit(-5)
    with pytest.raises(ValueError):
        acct.withdraw(0)
    with pytest.raises(ValueError):
        acct.withdraw(-1)


def test_negative_starting_balance_raises():
    with pytest.raises(ValueError):
        Account("sam", -1)


def test_owner_and_default_balance():
    acct = Account("sam")
    assert acct.owner == "sam"
    assert acct.balance == 0
