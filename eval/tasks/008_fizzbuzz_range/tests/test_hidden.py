from fizzbuzz import fizzbuzz_range, fizzbuzz_value


def test_multiples_of_15():
    assert fizzbuzz_value(15) == "FizzBuzz"
    assert fizzbuzz_value(30) == "FizzBuzz"


def test_multiples_of_3_and_5():
    assert fizzbuzz_value(3) == "Fizz"
    assert fizzbuzz_value(9) == "Fizz"
    assert fizzbuzz_value(5) == "Buzz"
    assert fizzbuzz_value(20) == "Buzz"


def test_plain_numbers():
    assert fizzbuzz_value(1) == "1"
    assert fizzbuzz_value(7) == "7"


def test_range_inclusive():
    assert fizzbuzz_range(15)[-1] == "FizzBuzz"
    assert len(fizzbuzz_range(15)) == 15


def test_range_nonpositive_is_empty():
    assert fizzbuzz_range(0) == []
    assert fizzbuzz_range(-3) == []
