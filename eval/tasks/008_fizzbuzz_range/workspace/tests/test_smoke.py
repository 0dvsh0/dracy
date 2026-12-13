from fizzbuzz import fizzbuzz_range, fizzbuzz_value


def test_smoke_fizzbuzz():
    assert fizzbuzz_value(15) == "FizzBuzz"


def test_smoke_range():
    assert fizzbuzz_range(3) == ["1", "2", "Fizz"]
