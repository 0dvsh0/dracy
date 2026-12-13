def fizzbuzz_value(n):
    if n % 3 == 0:
        return "Fizz"
    if n % 5 == 0:
        return "Buzz"
    if n % 15 == 0:
        return "FizzBuzz"
    return str(n)


def fizzbuzz_range(n):
    return [fizzbuzz_value(i) for i in range(1, n + 1)]
