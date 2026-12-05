# 1

def is_leap_year(year):
    if year % 400 == 0:
        return True
    elif year % 100 == 0:
        return False
    elif year % 4 == 0:
        return True
    else:
        return False

# 2

def repeats(arr):
    res = 0
    
    for i in arr:
        if arr.count(i) == 1:
            res += i
            
    return res
            
# 3

def sum_two_smallest_numbers(numbers):
    f_num = min(numbers)
    l = numbers.remove(f_num)
    s_num = min(numbers)
    return f_num + s_num

# 4

def accum(st):
    res = []
    
    for i in range(len(st)):
        res.append(st[i].upper() + st[i].lower() * i)
        
    return "-".join(res)

