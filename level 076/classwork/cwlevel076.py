# 1
def even_last(numbers): 
    if numbers == []:
        return 0
    
    return sum(numbers[::2]) * numbers[-1]


# 2

def solution(s):
    a = ''
    for i in s:
        if i == i.upper():
            a =a + ' '+ i
        else:
            a += i 
    return a

# 3

def solution(number):
    sum = 0
    for i in range(number):
        if i % 3 == 0 or i % 5 == 0:
            sum += i
    return sum


# 4

def move_zeros(lst):
    res1 = []
    res2 = []
    for i in lst:
        if i == 0:
            res2.append(i)
        else:
            res1.append(i)
    return res1 + res2

