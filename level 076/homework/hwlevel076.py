# 1
def square_or_square_root(arr):
    res = []
    
    for i in arr:
        k = int(i ** 0.5)
        if k * k == i:
            res.append(k)
        else:
            res.append(i * i)
    return res

# 2

def sum_mix(arr):
    larr = []
    for  i in arr:
        i = int(i)
        larr.append(i)
    return sum(larr)

# 3

def logical_calc(array, op):
    result = array[0]
    
    for i in  array[1:]:
        if op =="AND":
            result = result and i
        elif op == "OR":
            result = result or i
        elif op == "XOR":
            result = result != i
    return result

# 4

def calculator(x, y, op):
    if type(x) == str or type(y) ==str:
        return "unknown value"
    if op == "+":
        return x + y
    elif op  == "-":
        return  x - y
    elif op == "*":
        return x * y
    elif op == "/":
        return x / y
    else:
        return "unknown value"
    
# 5

def count_sheep(n):
    result = ""
    for i in range(1, n+1):
        result += f"{i} sheep..."
    return result

