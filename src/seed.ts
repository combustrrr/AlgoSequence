import { collection, doc, setDoc, getDocs } from 'firebase/firestore';
import { db } from './firebase.ts';

const csvData = `C1_SYNTAX_001,Concept 1: Conditionals [If-else],(A) Syntax,C1_SYNTAX,Syntax error placeholder.,"Write a syntax test.","[]",""
C1_CONCEPTUAL_001,Concept 1: Conditionals [If-else],(B) Conceptual,C1_CONCEPTUAL,Conceptual error placeholder.,"Write a conceptual test.","[]",""
C1_INPUT_001,Concept 1: Conditionals [If-else],(C) Input,C1_INPUT,Input error placeholder.,"Write an input test.","[]",""
C1_VARIABLE_001,Concept 1: Conditionals [If-else],(D) Variable,C1_VARIABLE,Variable error placeholder.,"Write a variable test.","[]",""
C1_ARRAYSTRING_001,Concept 1: Conditionals [If-else],(E) Array/String,C1_ARRAYSTRING,Array error placeholder.,"Write an array test.","[]",""
C1_CONDITION_OP_001,Concept 1: Conditionals [If-else],(F) Condition,C1_CONDITION_OP,Students often confuse even/odd logic by using division instead of the modulo operator (%) to check remainders.,"Given an integer, return True if it is even, else return False.","[{""input"": 10, ""output"": true, ""hidden"": false}, {""input"": 7, ""output"": false, ""hidden"": false}, {""input"": 0, ""output"": true, ""hidden"": true}, {""input"": 1, ""output"": false, ""hidden"": true}, {""input"": -1, ""output"": false, ""hidden"": true}]","def solve(n):
    if n % 2 == 0:
        return True
    else:
        return False"
C1_LOOP_001,Concept 1: Conditionals [If-else],(G) Loop,C1_LOOP,Loop error placeholder.,"Write a loop test.","[]",""
C1_COMPUTATION_FORMULA_001,Concept 1: Conditionals [If-else],(H) Computation,C1_COMPUTATION_FORMULA,The order of conditional branches matters; students often check for fizz or buzz before checking the combined fizzbuzz condition.,"Given a number n, return 'fizz' if divisible by 3, 'buzz' if divisible by 5, 'fizzbuzz' if divisible by both, and the number itself otherwise.","[{""input"": 15, ""output"": ""fizzbuzz"", ""hidden"": false}, {""input"": 10, ""output"": ""buzz"", ""hidden"": false}, {""input"": 30, ""output"": ""fizzbuzz"", ""hidden"": true}, {""input"": 7, ""output"": 7, ""hidden"": true}, {""input"": 0, ""output"": ""fizzbuzz"", ""hidden"": true}]","def solve(n):
    if n % 3 == 0 and n % 5 == 0:
        return ""fizzbuzz""
    elif n % 3 == 0:
        return ""fizz""
    elif n % 5 == 0:
        return ""buzz""
    else:
        return n"
C1_BRANCHING_001,Concept 1: Conditionals [If-else],(I) Branching,C1_BRANCHING,Branching error placeholder.,"Write a branching test.","[]",""
C1_OUTPUT_001,Concept 1: Conditionals [If-else],(J) Output,C1_OUTPUT,Output error placeholder.,"Write an output test.","[]",""
C1_CONDITION_BOUND_001,Concept 1: Conditionals [If-else],(F) Condition,C1_CONDITION_BOUND,Incorrect use of multiple if statements instead of if-elif can lead to multiple grades being assigned to a single score.,"Given a temperature in Celsius, convert it to Fahrenheit using the formula F = (C * 1.8) + 32. If the temperature is above 90°F, return True otherwise, return False.","[{""input"": 90, ""output"": ""A"", ""hidden"": false}, {""input"": 85, ""output"": ""B"", ""hidden"": false}, {""input"": 50, ""output"": ""F"", ""hidden"": true}, {""input"": 0, ""output"": ""F"", ""hidden"": true}, {""input"": 1, ""output"": ""F"", ""hidden"": true}]","def solve(score):
    if score >= 90:
        return ""A""
    elif score >= 80:
        return ""B""
    elif score >= 70:
        return ""C""
    elif score >= 60:
        return ""D""
    else:
        return ""F"""
C1_CONDITION_LOGIC_001,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_LOGIC,Finding the smallest of three requires nested logic or complex boolean expressions where students often miss one comparison.,"Given a year, return True if it is a leap year, else return False. A leap year is divisible by 4, except for years that are divisible by 100. However, years that are divisible by 400 are also leap years.","[{""input"": [3, 4, 5], ""output"": 3, ""hidden"": false}, {""input"": [10, 2, 8], ""output"": 2, ""hidden"": false}, {""input"": [5, 5, 5], ""output"": 5, ""hidden"": true}, {""input"": [1, 2, 3], ""output"": 1, ""hidden"": true}, {""input"": [-1, -2, -3], ""output"": -3, ""hidden"": true}]","def solve(nums):
    a, b, c = nums
    if a <= b and a <= c:
        return a
    elif b <= a and b <= c:
        return b
    else:
        return c"
C1_BRANCHING_ELIF_001,Concept 1: Conditionals [If-else],(F) Branching,C1_BRANCHING_ELIF,Equilateral triangles are a subset of isosceles; students often fail to check the most specific condition first.,"Given two numbers, a and b, return the value of a/b (return None if b is zero).","[{""input"": [1, 2, 3], ""output"": ""scalene"", ""hidden"": false}, {""input"": [3, 3, 3], ""output"": ""equilateral"", ""hidden"": false}, {""input"": [3, 3, 4], ""output"": ""isosceles"", ""hidden"": true}, {""input"": [-1, -2, -3], ""output"": ""scalene"", ""hidden"": true}, {""input"": [0, 0, 0], ""output"": ""equilateral"", ""hidden"": true}]","def solve(sides):
    a, b, c = sides
    if a == b == c:
        return ""equilateral""
    elif a == b or b == c or a == c:
        return ""isosceles""
    else:
        return ""scalene"""
C1_BRANCHING_NEST_001,Concept 1: Conditionals [If-else],(F) Branching,C1_BRANCHING_NEST,Quadrant logic requires strict handling of zero; students often miss cases where a point lies exactly on an axis.,"Given a point (x1, y1), return the quadrant (integer values given below) in which this point lies. [0: origin, 1: first quadrant, 2: second quadrant, 3: third quadrant, 4: fourth quadrant, 12: positive y-axis, 23: negative x-axis, 34: negative y-axis, 41: positive x-axis]","[{""input"": [1, 1], ""output"": 1, ""hidden"": false}, {""input"": [-1, 1], ""output"": 2, ""hidden"": false}, {""input"": [-1, -1], ""output"": 3, ""hidden"": true}, {""input"": [1, -1], ""output"": 4, ""hidden"": true}, {""input"": [100, -100], ""output"": 4, ""hidden"": true}]","def solve(coords):
    x, y = coords
    if x > 0 and y > 0:
        return 1
    elif x < 0 and y > 0:
        return 2
    elif x < 0 and y < 0:
        return 3
    else:
        return 4"
C1_COMPUTATION_FORMULA_002,Concept 1: Conditionals [If-else],(D) Computation,C1_COMPUTATION_FORMULA,Horizontal/vertical lines are edge cases in slope calculation where division by zero must be handled by a specific branch.,"Given two points (x1, y1) and (x2, y2), return the slope and intercept of the line joining these two points (the line may be perfectly horizontal or vertical). Input should be in this format : (x1, y1, x2, y2).","[{""input"": [0, 0, 1, 1], ""output"": [1.0, 0.0], ""hidden"": false}, {""input"": [1, 1, 1, 5], ""output"": ""vertical"", ""hidden"": false}]","def solve(coords):
    x1, y1, x2, y2 = coords
    if x1 == x2:
        return ""vertical""
    slope = (y2 - y1) / (x2 - x1)
    intercept = y1 - slope * x1
    return [slope, intercept]"
C1_COMPUTATION_FORMULA_003,Concept 1: Conditionals [If-else],(D) Computation,C1_COMPUTATION_FORMULA,Complex roots in quadratic equations require separate handling of the discriminant; students often try to sqrt negative numbers.,"Given a quadratic equation with coefficients a, b and c, return the two solutions (may be real or complex). You should not take the square root of a negative number in your code. Output should be a list of two tuples. So if the roots are 1+2j and 1–2j, the output of the function should be [(1,2), (1,-2)]. If the roots are real, then the second part of both the tuples becomes zero.","[{""input"": [1, -3, 2], ""output"": [[2.0, 0.0], [1.0, 0.0]], ""hidden"": false}, {""input"": [1, 0, 1], ""output"": [[0.0, 1.0], [0.0, -1.0]], ""hidden"": false}, {""input"": [1, 2, 3], ""output"": [[-1.0, 1.4142135623730951], [-1.0, -1.4142135623730951]], ""hidden"": true}, {""input"": [-1, -2, -3], ""output"": [[-1.0, -1.4142135623730951], [-1.0, 1.4142135623730951]], ""hidden"": true}, {""input"": [10, 20, 30], ""output"": [[-1.0, 1.4142135623730951], [-1.0, -1.4142135623730951]], ""hidden"": true}]","def solve(coeffs):
    a, b, c = coeffs
    d = b**2 - 4*a*c
    if d >= 0:
        r1 = (-b + d**0.5) / (2*a)
        r2 = (-b - d**0.5) / (2*a)
        return [[r1, 0.0], [r2, 0.0]]
    else:
        real = -b / (2*a)
        imag = ((-d)**0.5) / (2*a)
        return [[real, imag], [real, -imag]]"
C1_CONDITION_BOUND_002,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_BOUND,Collinearity requires checking for a zero area or equal slopes; students often fail to handle vertical line cases correctly.,"Given three points, return True if they lie on the same straight line, else return False. Input should be in this format : (x1, y1, x2, y2, x3, y3).","[{""input"": [0, 0, 1, 1, 2, 2], ""output"": true, ""hidden"": false}, {""input"": [0, 0, 1, 0, 0, 1], ""output"": false, ""hidden"": false}]","def solve(coords):
    x1, y1, x2, y2, x3, y3 = coords
    area = x1*(y2 - y3) + x2*(y3 - y1) + x3*(y1 - y2)
    if area == 0:
        return True
    else:
        return False"
C1_CONDITION_OP_002,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_OP,Students often use incorrect comparison operators or fail to handle equal values when finding the minimum.,"Given three integers, return the smallest one.","[{""input"": [10, 5, 20], ""output"": 5, ""hidden"": false}, {""input"": [1, 1, 1], ""output"": 1, ""hidden"": false}, {""input"": [1, 2, 3], ""output"": 1, ""hidden"": true}, {""input"": [-1, -2, -3], ""output"": -3, ""hidden"": true}, {""input"": [0, 0, 0], ""output"": 0, ""hidden"": true}]","def solve(nums):
    a, b, c = nums
    if a <= b and a <= c:
        return a
    elif b <= a and b <= c:
        return b
    else:
        return c"
C1_CONDITION_OP_003,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_OP,"Students often confuse the elif order, checking for lower boundaries before higher ones, leading to incorrect grade assignments.","Given a student's percentage score, return their letter grade. Use these boundaries: score >= 90 returns 'A', score >= 80 returns 'B', score >= 70 returns 'C', score >= 60 returns 'D', otherwise return 'F'.","[{""input"": 95, ""output"": ""A"", ""hidden"": false}, {""input"": 82, ""output"": ""B"", ""hidden"": false}, {""input"": 75, ""output"": ""C"", ""hidden"": true}, {""input"": 65, ""output"": ""D"", ""hidden"": true}, {""input"": 40, ""output"": ""F"", ""hidden"": true}]","def solve(score):
    if score >= 90:
        return ""A""
    elif score >= 80:
        return ""B""
    elif score >= 70:
        return ""C""
    elif score >= 60:
        return ""D""
    else:
        return ""F"""
C1_CONDITION_OP_004,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_OP,Age boundaries must be exclusive or sorted; students often forget that 12.5 represents a child and fail to handle non-integer ages.,"Given an integer representing a person's age, return their age group: 'infant' if age <= 1, 'child' if age <= 12, 'teenager' if age <= 17, 'adult' if age <= 64, 'senior' otherwise.","[{""input"": 1, ""output"": ""infant"", ""hidden"": false}, {""input"": 10, ""output"": ""child"", ""hidden"": false}, {""input"": 15, ""output"": ""teenager"", ""hidden"": true}, {""input"": 30, ""output"": ""adult"", ""hidden"": true}, {""input"": 70, ""output"": ""senior"", ""hidden"": true}]","def solve(age):
    if age <= 1:
        return ""infant""
    elif age <= 12:
        return ""child""
    elif age <= 17:
        return ""teenager""
    elif age <= 64:
        return ""adult""
    else:
        return ""senior"""
C1_CONDITION_OP_005,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_OP,"Speed thresholds often have off-by-one errors in boundaries (e.g., using > instead of >= for fine boundaries).","Given the speed of a vehicle in km/h, return the fine amount: 0 if speed <= 60, 500 if speed <= 80, 1000 if speed <= 100, and 2000 otherwise.","[{""input"": 50, ""output"": 0, ""hidden"": false}, {""input"": 75, ""output"": 500, ""hidden"": false}, {""input"": 90, ""output"": 1000, ""hidden"": true}, {""input"": 120, ""output"": 2000, ""hidden"": true}, {""input"": 0, ""output"": 0, ""hidden"": true}]","def solve(speed):
    if speed <= 60:
        return 0
    elif speed <= 80:
        return 500
    elif speed <= 100:
        return 1000
    else:
        return 2000"
C1_CONDITION_OP_006,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_OP,"Students often forget to validate input, such as checking if a radius is negative before performing calculations.","Given the radius of a circle, return its area if the radius is non-negative, otherwise return -1. Use pi = 3.14159.","[{""input"": 10, ""output"": 314.159, ""hidden"": false}, {""input"": -5, ""output"": -1, ""hidden"": false}, {""input"": 0, ""output"": 0.0, ""hidden"": true}, {""input"": 1, ""output"": 3.14159, ""hidden"": true}, {""input"": -1, ""output"": -1, ""hidden"": true}]","def solve(r):
    if r >= 0:
        return 3.14159 * r * r
    else:
        return -1"
C1_CONDITION_LOGIC_002,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_LOGIC,The triangle inequality theorem requires checking all three pairs; students often only check one pair of sides.,"Given three sides of a triangle a, b, c, return True if they can form a valid triangle (sum of any two sides must be greater than the third), else return False.","[{""input"": [3, 4, 5], ""output"": true, ""hidden"": false}, {""input"": [1, 2, 5], ""output"": false, ""hidden"": false}, {""input"": [1, 2, 3], ""output"": false, ""hidden"": true}, {""input"": [-1, -2, -3], ""output"": false, ""hidden"": true}, {""input"": [0, 0, 0], ""output"": false, ""hidden"": true}]","def solve(sides):
    a, b, c = sides
    if a + b > c and a + c > b and b + c > a:
        return True
    else:
        return False"
C1_CONDITION_LOGIC_003,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_LOGIC,Vowel checks often fail to handle case sensitivity or incorrectly use boolean logic with OR instead of IN.,"Given a character, return True if it is a vowel (a, e, i, o, u — both uppercase and lowercase), else return False.","[{""input"": ""a"", ""output"": true, ""hidden"": false}, {""input"": ""Z"", ""output"": false, ""hidden"": false}, {""input"": ""E"", ""output"": true, ""hidden"": true}, {""input"": """", ""output"": false, ""hidden"": true}, {""input"": "" "", ""output"": false, ""hidden"": true}]","def solve(char):
    c = char.lower()
    if c == ""a"" or c == ""e"" or c == ""i"" or c == ""o"" or c == ""u"":
        return True
    else:
        return False"
C1_CONDITION_LOGIC_004,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_LOGIC,Divisibility by two numbers requires AND logic; students often use OR by mistake or forget to chain conditions.,"Given an integer, return True if it is divisible by both 3 and 7, else return False.","[{""input"": 21, ""output"": true, ""hidden"": false}, {""input"": 14, ""output"": false, ""hidden"": false}, {""input"": 42, ""output"": true, ""hidden"": true}, {""input"": 0, ""output"": true, ""hidden"": true}, {""input"": 1, ""output"": false, ""hidden"": true}]","def solve(n):
    if n % 3 == 0 and n % 7 == 0:
        return True
    else:
        return False"
C1_CONDITION_LOGIC_005,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_LOGIC,Leap year logic is a classic nested conditional trap requiring simultaneous checks for century and 400-year rules.,"Given a year and a month (1-12), return the number of days in that month. Account for leap years for February.","[{""input"": [2024, 2], ""output"": 29, ""hidden"": false}, {""input"": [2023, 2], ""output"": 28, ""hidden"": false}, {""input"": [2024, 4], ""output"": 30, ""hidden"": true}, {""input"": [2024, 1], ""output"": 31, ""hidden"": true}, {""input"": [100, -100], ""output"": 31, ""hidden"": true}]","def solve(data):
    year, month = data
    if month == 2:
        if (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0):
            return 29
        else:
            return 28
    elif month == 4 or month == 6 or month == 9 or month == 11:
        return 30
    else:
        return 31"
C1_CONDITION_LOGIC_006,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_LOGIC,"Checking for exactly two equal numbers requires excluding the case where all three are equal, a common logic gap.","Given three integers, return True if exactly two of them are equal, else return False.","[{""input"": [5, 5, 10], ""output"": true, ""hidden"": false}, {""input"": [5, 6, 7], ""output"": false, ""hidden"": false}, {""input"": [5, 5, 5], ""output"": false, ""hidden"": true}, {""input"": [1, 2, 3], ""output"": false, ""hidden"": true}, {""input"": [-1, -2, -3], ""output"": false, ""hidden"": true}]","def solve(nums):
    a, b, c = nums
    count = 0
    if a == b:
        count += 1
    if b == c:
        count += 1
    if a == c:
        count += 1
    if count == 1:
        return True
    else:
        return False"
C1_CONDITION_BOUND_003,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_BOUND,Zero is neither positive nor negative; students often use a simple binary if-else instead of a three-way branch.,"Given an integer n, return 'positive' if n > 0, 'negative' if n < 0, and 'zero' if n == 0.","[{""input"": 5, ""output"": ""positive"", ""hidden"": false}, {""input"": -3, ""output"": ""negative"", ""hidden"": false}, {""input"": 0, ""output"": ""zero"", ""hidden"": true}, {""input"": 1, ""output"": ""positive"", ""hidden"": true}, {""input"": -1, ""output"": ""negative"", ""hidden"": true}]","def solve(n):
    if n > 0:
        return ""positive""
    elif n < 0:
        return ""negative""
    else:
        return ""zero"""
C1_CONDITION_BOUND_004,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_BOUND,"BMI categories have overlapping boundaries; students often use if-if instead of if-elif, leading to incorrect re-assignments.","Given a BMI value (float), return the category: 'underweight' if BMI < 18.5, 'normal' if BMI < 25, 'overweight' if BMI < 30, 'obese' otherwise.","[{""input"": 22.0, ""output"": ""normal"", ""hidden"": false}, {""input"": 17.5, ""output"": ""underweight"", ""hidden"": false}, {""input"": 28.0, ""output"": ""overweight"", ""hidden"": true}, {""input"": 35.0, ""output"": ""obese"", ""hidden"": true}, {""input"": 0.0, ""output"": ""underweight"", ""hidden"": true}]","def solve(bmi):
    if bmi < 18.5:
        return ""underweight""
    elif bmi < 25:
        return ""normal""
    elif bmi < 30:
        return ""overweight""
    else:
        return ""obese"""
C1_CONDITION_BOUND_005,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_BOUND,"Rectangle validation requires checking for zero/negative values before comparing sides, a common validation oversight.","Given the length and width of a rectangle, return 'square' if both are equal, 'rectangle' if both are positive, otherwise return 'invalid'.","[{""input"": [5, 5], ""output"": ""square"", ""hidden"": false}, {""input"": [5, 10], ""output"": ""rectangle"", ""hidden"": false}, {""input"": [-1, 5], ""output"": ""invalid"", ""hidden"": true}, {""input"": [100, -100], ""output"": ""invalid"", ""hidden"": true}]","def solve(dims):
    l, w = dims
    if l <= 0 or w <= 0:
        return ""invalid""
    elif l == w:
        return ""square""
    else:
        return ""rectangle"""
C1_CONDITION_BOUND_006,Concept 1: Conditionals [If-else],(E) Condition,C1_CONDITION_BOUND,Progressive electricity boundaries require cumulative math; students often fail to subtract previously taxed units correctly.,"Given an electricity usage in kWh, calculate the bill: first 100 units at 5 per unit, next 100 at 8 per unit, and above 200 at 10 per unit.","[{""input"": 50, ""output"": 250, ""hidden"": false}, {""input"": 150, ""output"": 900, ""hidden"": false}, {""input"": 250, ""output"": 1800, ""hidden"": true}, {""input"": 0, ""output"": 0, ""hidden"": true}, {""input"": 1, ""output"": 5, ""hidden"": true}]","def solve(kwh):
    if kwh <= 100:
        return kwh * 5
    elif kwh <= 200:
        return (100 * 5) + (kwh - 100) * 8
    else:
        return (100 * 5) + (100 * 8) + (kwh - 200) * 10"
C1_BRANCHING_ELIF_002,Concept 1: Conditionals [If-else],(F) Branching,C1_BRANCHING_ELIF,Day-of-week indexing often has off-by-one errors or fails to handle inputs outside the 1-7 range with a default case.,"Given a number from 1 to 7, return the corresponding day of the week ('Monday' for 1, 'Tuesday' for 2, etc.). Return 'Invalid' for any other number.","[{""input"": 1, ""output"": ""Monday"", ""hidden"": false}, {""input"": 7, ""output"": ""Sunday"", ""hidden"": false}, {""input"": 0, ""output"": ""Invalid"", ""hidden"": true}, {""input"": 8, ""output"": ""Invalid"", ""hidden"": true}, {""input"": -1, ""output"": ""Invalid"", ""hidden"": true}]","def solve(n):
    if n == 1:
        return ""Monday""
    elif n == 2:
        return ""Tuesday""
    elif n == 3:
        return ""Wednesday""
    elif n == 4:
        return ""Thursday""
    elif n == 5:
        return ""Friday""
    elif n == 6:
        return ""Saturday""
    elif n == 7:
        return ""Sunday""
    else:
        return ""Invalid"""
C1_BRANCHING_ELIF_003,Concept 1: Conditionals [If-else],(F) Branching,C1_BRANCHING_ELIF,"Boundary conditions for grades (Pass/Fail) are often misinterpreted, specially using < 40 instead of <= 39 for Fail.","Given an integer score (0-100), classify it as 'Fail' (below 40), 'Pass' (40-59), 'Merit' (60-74), or 'Distinction' (75 and above). Return 'Invalid' if out of range.","[{""input"": 30, ""output"": ""Fail"", ""hidden"": false}, {""input"": 50, ""output"": ""Pass"", ""hidden"": false}, {""input"": 70, ""output"": ""Merit"", ""hidden"": true}, {""input"": 85, ""output"": ""Distinction"", ""hidden"": true}, {""input"": 105, ""output"": ""Invalid"", ""hidden"": true}]","def solve(score):
    if score < 0 or score > 100:
        return ""Invalid""
    elif score < 40:
        return ""Fail""
    elif score < 60:
        return ""Pass""
    elif score < 75:
        return ""Merit""
    else:
        return ""Distinction"""
C1_BRANCHING_ELIF_004,Concept 1: Conditionals [If-else],(F) Branching,C1_BRANCHING_ELIF,Division by zero is a classic runtime error trap; students often forget to check the divisor before performing the operation.,"Given two numbers and an operator (+, -, *, /), return the result of the operation. Return None for division by zero and 'Invalid' for unknown operators.","[{""input"": [10, 5, ""+""], ""output"": 15, ""hidden"": false}, {""input"": [10, 5, ""/""], ""output"": 2.0, ""hidden"": false}, {""input"": [10, 0, ""/""], ""output"": null, ""hidden"": true}, {""input"": [10, 5, ""%""], ""output"": ""Invalid"", ""hidden"": true}, {""input"": [1, 2, 3], ""output"": ""Invalid"", ""hidden"": true}]","def solve(params):
    n1, n2, op = params
    if op == ""+"":
        return n1 + n2
    elif op == ""-"":
        return n1 - n2
    elif op == ""*"":
        return n1 * n2
    elif op == ""/"":
        if n2 == 0:
            return None
        else:
            return n1 / n2
    else:
        return ""Invalid"""
C1_BRANCHING_ELIF_005,Concept 1: Conditionals [If-else],(F) Branching,C1_BRANCHING_ELIF,Season classification requires complex grouping of months; students often miss the edge case of December being in Winter.,"Given the month number (1-12), return the season: 'Winter' for 12,1,2; 'Spring' for 3,4,5; 'Summer' for 6,7,8; 'Autumn' for 9,10,11.","[{""input"": 1, ""output"": ""Winter"", ""hidden"": false}, {""input"": 4, ""output"": ""Spring"", ""hidden"": false}, {""input"": 7, ""output"": ""Summer"", ""hidden"": true}, {""input"": 10, ""output"": ""Autumn"", ""hidden"": true}, {""input"": 0, ""output"": ""Autumn"", ""hidden"": true}]","def solve(m):
    if m == 12 or m == 1 or m == 2:
        return ""Winter""
    elif m >= 3 and m <= 5:
        return ""Spring""
    elif m >= 6 and m <= 8:
        return ""Summer""
    else:
        return ""Autumn"""
C1_BRANCHING_ELIF_006,Concept 1: Conditionals [If-else],(F) Branching,C1_BRANCHING_ELIF,"HTTP status categories follow strict ranges; students often use incorrect boolean logic for range checks (e.g., code < 200 and code > 299).","Given an HTTP status code, return its category: 'Informational' for 100-199, 'Success' for 200-299, 'Redirection' for 300-399, 'Client Error' for 400-499, 'Server Error' for 500-599, 'Unknown' otherwise.","[{""input"": 101, ""output"": ""Informational"", ""hidden"": false}, {""input"": 200, ""output"": ""Success"", ""hidden"": false}, {""input"": 404, ""output"": ""Client Error"", ""hidden"": true}, {""input"": 600, ""output"": ""Unknown"", ""hidden"": true}, {""input"": 0, ""output"": ""Unknown"", ""hidden"": true}]","def solve(code):
    if code >= 100 and code <= 199:
        return ""Informational""
    elif code >= 200 and code <= 299:
        return ""Success""
    elif code >= 300 and code <= 399:
        return ""Redirection""
    elif code >= 400 and code <= 499:
        return ""Client Error""
    elif code >= 500 and code <= 599:
        return ""Server Error""
    else:
        return ""Unknown"""
C1_BRANCHING_NEST_002,Concept 1: Conditionals [If-else],(F) Branching,C1_BRANCHING_NEST,Driving eligibility requires nested binary checks; students often forget to handle the case of being old enough but unlicensed.,"Given a person's age and whether they have a license (True/False), determine if they can drive: 'Can drive' if age >= 18 and has license, 'Needs license' if age >= 18 but no license, 'Too young' if under 18.","[{""input"": [20, true], ""output"": ""Can drive"", ""hidden"": false}, {""input"": [20, false], ""output"": ""Needs license"", ""hidden"": false}, {""input"": [16, true], ""output"": ""Too young"", ""hidden"": true}, {""input"": [100, -100], ""output"": ""Can drive"", ""hidden"": true}]","def solve(data):
    age, has_license = data
    if age >= 18:
        if has_license:
            return ""Can drive""
        else:
            return ""Needs license""
    else:
        return ""Too young"""
C1_BRANCHING_NEST_003,Concept 1: Conditionals [If-else],(F) Branching,C1_BRANCHING_NEST,Exam eligibility requires meeting multiple thresholds; students often prioritize the score over the attendance requirement.,"Given a student's attendance percentage and exam score, determine eligibility: 'Pass with distinction' if attendance >= 75 and score >= 75, 'Pass' if attendance >= 75 and score >= 40, 'Detained' if attendance < 75, 'Fail' if score < 40.","[{""input"": [80, 80], ""output"": ""Pass with distinction"", ""hidden"": false}, {""input"": [80, 50], ""output"": ""Pass"", ""hidden"": false}, {""input"": [60, 80], ""output"": ""Detained"", ""hidden"": true}, {""input"": [80, 30], ""output"": ""Fail"", ""hidden"": true}, {""input"": [100, -100], ""output"": ""Fail"", ""hidden"": true}]","def solve(data):
    attendance, score = data
    if attendance < 75:
        return ""Detained""
    else:
        if score >= 75:
            return ""Pass with distinction""
        elif score >= 40:
            return ""Pass""
        else:
            return ""Fail"""
C1_BRANCHING_NEST_004,Concept 1: Conditionals [If-else],(F) Branching,C1_BRANCHING_NEST,Loan approval involves conflicting conditions (AND vs OR); students often swap logical operators under complexity.,"Given an applicant's income and credit score, return loan eligibility: 'Approved' if income > 50000 and credit > 700, 'Review' if income > 50000 or credit > 700, 'Denied' otherwise.","[{""input"": [60000, 750], ""output"": ""Approved"", ""hidden"": false}, {""input"": [60000, 600], ""output"": ""Review"", ""hidden"": false}, {""input"": [40000, 600], ""output"": ""Denied"", ""hidden"": true}, {""input"": [100, -100], ""output"": ""Denied"", ""hidden"": true}]","def solve(data):
    income, credit = data
    if income > 50000 and credit > 700:
        return ""Approved""
    elif income > 50000 or credit > 700:
        return ""Review""
    else:
        return ""Denied"""
C1_BRANCHING_NEST_005,Concept 1: Conditionals [If-else],(F) Branching,C1_BRANCHING_NEST,Circle boundaries (Inside/On/Outside) require exact equality checks that often fail due to floating point precision issues.,"Given the coordinates (x, y) and a radius r, return whether the point is 'inside', 'on', or 'outside' the circle centered at origin.","[{""input"": [0, 0, 5], ""output"": ""inside"", ""hidden"": false}, {""input"": [5, 0, 5], ""output"": ""on"", ""hidden"": false}, {""input"": [6, 0, 5], ""output"": ""outside"", ""hidden"": true}, {""input"": [1, 2, 3], ""output"": ""inside"", ""hidden"": true}, {""input"": [-1, -2, -3], ""output"": ""inside"", ""hidden"": true}]","def solve(data):
    x, y, r = data
    dist_sq = x*x + y*y
    r_sq = r*r
    if dist_sq < r_sq:
        return ""inside""
    elif dist_sq == r_sq:
        return ""on""
    else:
        return ""outside"""
C1_COMPUTATION_FORMULA_004,Concept 1: Conditionals [If-else],(D) Computation,C1_COMPUTATION_FORMULA,Simple interest with zero time requires a specific early return; students often perform divide-by-zero or redundant math.,"Given the principal amount, rate of interest, and time in years, return the simple interest. If time is 0, return 0.","[{""input"": [1000, 5, 2], ""output"": 100.0, ""hidden"": false}, {""input"": [1000, 5, 0], ""output"": 0, ""hidden"": false}, {""input"": [1, 2, 3], ""output"": 0.06, ""hidden"": true}, {""input"": [-1, -2, -3], ""output"": -0.06, ""hidden"": true}, {""input"": [0, 0, 0], ""output"": 0, ""hidden"": true}]","def solve(data):
    p, r, t = data
    if t == 0:
        return 0
    return (p * r * t) / 100"
C1_COMPUTATION_FORMULA_005,Concept 1: Conditionals [If-else],(D) Computation,C1_COMPUTATION_FORMULA,Area calculations for triangles require non-negativity checks; students often proceed with negative inputs leading to physical impossibilities.,"Given the base and height of a triangle, return its area. If either value is negative, return -1.","[{""input"": [10, 5], ""output"": 25.0, ""hidden"": false}, {""input"": [-1, 5], ""output"": -1, ""hidden"": false}, {""input"": [100, -100], ""output"": -1, ""hidden"": true}]","def solve(data):
    b, h = data
    if b < 0 or h < 0:
        return -1
    return 0.5 * b * h"
C1_COMPUTATION_FORMULA_006,Concept 1: Conditionals [If-else],(D) Computation,C1_COMPUTATION_FORMULA,Distance calculations involving identical points are edge cases where students often miss the zero-distance return path.,"Given two points (x1,y1) and (x2,y2), return the Euclidean distance between them. If both points are the same, return 0.","[{""input"": [0, 0, 3, 4], ""output"": 5.0, ""hidden"": false}, {""input"": [1, 1, 1, 1], ""output"": 0, ""hidden"": false}]","def solve(data):
    x1, y1, x2, y2 = data
    dx = x2 - x1
    dy = y2 - y1
    dist = (dx**2 + dy**2)**0.5
    if dist == 0:
        return 0
    return dist"
C1_SYNTAX_ERR_001,Concept 1: Conditionals [If-else],Syntax,C1_SYNTAX_ERR,Even/Odd classification often fails to handle negative numbers or zero correctly if used with simple % 2 logic.,"Given a number, return 'even' if it is even, 'odd' otherwise. Ensure proper indentation so that the return statement is inside the correct branch.","[{""input"": 10, ""output"": ""even"", ""hidden"": false}, {""input"": 7, ""output"": ""odd"", ""hidden"": false}, {""input"": 0, ""output"": ""even"", ""hidden"": true}, {""input"": 1, ""output"": ""odd"", ""hidden"": true}, {""input"": -1, ""output"": ""odd"", ""hidden"": true}]","def solve(n):
    if n % 2 == 0:
        return ""even""
    else:
        return ""odd"""
C1_SYNTAX_ERR_002,Concept 1: Conditionals [If-else],Syntax,C1_SYNTAX_ERR,Absolute difference requires swapped subtraction in the else block; students often forget the negative sign or use the abs() built-in.,"Given two numbers, return the absolute difference between them. Use an if-else block (not the abs function) and pay close attention to indentation.","[{""input"": [10, 5], ""output"": 5, ""hidden"": false}, {""input"": [5, 10], ""output"": 5, ""hidden"": false}, {""input"": [5, 5], ""output"": 0, ""hidden"": true}, {""input"": [100, -100], ""output"": 200, ""hidden"": true}]","def solve(data):
    a, b = data
    if a > b:
        return a - b
    else:
        return b - a"
C1_SYNTAX_ERR_003,Concept 1: Conditionals [If-else],Syntax,C1_SYNTAX_ERR,Multiples of five require modulo checks; students often use assignment (=) instead of comparison (==) inside the if statement.,"Given an integer, return True if it is a multiple of 5, else return False. Be careful to use == for comparison, not = for assignment.","[{""input"": 10, ""output"": true, ""hidden"": false}, {""input"": 7, ""output"": false, ""hidden"": false}, {""input"": 0, ""output"": true, ""hidden"": true}, {""input"": 1, ""output"": false, ""hidden"": true}, {""input"": -1, ""output"": false, ""hidden"": true}]","def solve(n):
    if n % 5 == 0:
        return True
    else:
        return False"
C1_SYNTAX_ERR_004,Concept 1: Conditionals [If-else],Syntax,C1_SYNTAX_ERR,Case-insensitive string comparison is a common trap; students often compare directly without using .lower() or .upper().,"Given a string, return True if the string equals 'hello' (case-insensitive), else return False. Pay attention to using == for comparison.","[{""input"": ""Hello"", ""output"": true, ""hidden"": false}, {""input"": ""HELLO"", ""output"": true, ""hidden"": false}, {""input"": ""world"", ""output"": false, ""hidden"": true}, {""input"": """", ""output"": false, ""hidden"": true}, {""input"": "" "", ""output"": false, ""hidden"": true}]","def solve(s):
    if s.lower() == ""hello"":
        return True
    else:
        return False"
C1_SYNTAX_ERR_005,Concept 1: Conditionals [If-else],Syntax,C1_SYNTAX_ERR,FizzBuzz logic requires testing for the most specific case (divisible by both) first; students often hit the first general if and exit.,"Given a number n, return 'fizz' if divisible by 3, 'buzz' if divisible by 5, 'fizzbuzz' if divisible by both, and the number itself otherwise. Ensure each branch is properly indented.","[{""input"": 15, ""output"": ""fizzbuzz"", ""hidden"": false}, {""input"": 9, ""output"": ""fizz"", ""hidden"": false}, {""input"": 10, ""output"": ""buzz"", ""hidden"": true}, {""input"": 7, ""output"": 7, ""hidden"": true}, {""input"": 0, ""output"": ""fizzbuzz"", ""hidden"": true}]","def solve(n):
    if n % 3 == 0 and n % 5 == 0:
        return ""fizzbuzz""
    elif n % 3 == 0:
        return ""fizz""
    elif n % 5 == 0:
        return ""buzz""
    else:
        return n"
C1_INPUT_ERR_001,Concept 1: Conditionals [If-else],(A) Input,C1_INPUT_ERR,Float multiplication errors occur when students round early or fail to account for fraction precision in price calculations.,"Given a decimal number representing a price, return the price after applying 10% discount. The input must be read as float, not int.","[{""input"": 100.0, ""output"": 90.0, ""hidden"": false}, {""input"": 50.0, ""output"": 45.0, ""hidden"": false}, {""input"": 0.0, ""output"": 0.0, ""hidden"": true}, {""input"": 1.0, ""output"": 0.9, ""hidden"": true}, {""input"": -1.0, ""output"": -0.9, ""hidden"": true}]","def solve(price):
    return price * 0.9"
C1_INPUT_ERR_002,Concept 1: Conditionals [If-else],(A) Input,C1_INPUT_ERR,"Receiving and parsing three inputs as coefficients requires careful variable mapping; students often swap a, b, and c during receipt.","Given two numbers representing the sides of a rectangle, return the area. The inputs could be decimal values, so ensure they are treated as floats.","[{""input"": [2, 5, 15], ""output"": 5.0, ""hidden"": false}, {""input"": [1, 10, 20], ""output"": 10.0, ""hidden"": false}, {""input"": [1, 2, 3], ""output"": 1.0, ""hidden"": true}, {""input"": [-1, -2, -3], ""output"": 1.0, ""hidden"": true}, {""input"": [10, 20, 30], ""output"": 1.0, ""hidden"": true}]","def solve(coeffs):
    a, b, c = coeffs
    return (c - b) / a"
C1_INPUT_ERR_003,Concept 1: Conditionals [If-else],(A) Input,C1_INPUT_ERR,Returning multiple values as a list or tuple requires correct container syntax; students often return only one of the requested average values.,"Given a temperature that can be a decimal value, return 'hot' if above 37.5, 'normal' if between 36.0 and 37.5 (inclusive), 'cold' otherwise. Handle decimal inputs properly.","[{""input"": [""Alice"", 80, 90], ""output"": [""Alice"", 85.0], ""hidden"": false}, {""input"": [""Bob"", 40, 50], ""output"": [""Bob"", 45.0], ""hidden"": false}]","def solve(data):
    name, m1, m2 = data
    avg = (m1 + m2) / 2
    return [name, avg]"
C1_INPUT_ERR_004,Concept 1: Conditionals [If-else],(A) Input,C1_INPUT_ERR,Formatting output strings (Even/Odd) requires exact case matching; students often return whole booleans or lowercased strings.,"Given three coefficients a, b, c of a linear equation ax + b = c, return the value of x. Ensure all three inputs are correctly received and handled.","[{""input"": 10, ""output"": ""Even"", ""hidden"": false}, {""input"": 7, ""output"": ""Odd"", ""hidden"": false}, {""input"": 0, ""output"": ""Even"", ""hidden"": true}, {""input"": 1, ""output"": ""Odd"", ""hidden"": true}, {""input"": -1, ""output"": ""Odd"", ""hidden"": true}]","def solve(n):
    if n % 2 == 0:
        return ""Even""
    else:
        return ""Odd"""
C1_INPUT_ERR_005,Concept 1: Conditionals [If-else],(A) Input,C1_INPUT_ERR,"Celsius conversion involves operator precedence; students often divide 9/5 incorrectly (e.g., using integer division //) or forget parentheses.","Given a student's name and their marks in two subjects, return the name and the average marks. Ensure both string and numeric inputs are handled correctly.","[{""input"": 0, ""output"": ""32.00"", ""hidden"": false}, {""input"": 100, ""output"": ""212.00"", ""hidden"": false}, {""input"": 37, ""output"": ""98.60"", ""hidden"": true}, {""input"": 1, ""output"": ""33.80"", ""hidden"": true}, {""input"": -1, ""output"": ""30.20"", ""hidden"": true}]","def solve(c):
    f = (c * 9/5) + 32
    return ""{:.2f}"".format(f)"
C1_OUTPUT_ERR_001,Concept 1: Conditionals [If-else],(B) Output,C1_OUTPUT_ERR,Dynamic string concatenation (The larger number is X) often fails when student forgets to cast the integer X to a string.,"Given an integer, return the string 'Even' or 'Odd' (with exact capitalization). Output must be a string, not a boolean.","[{""input"": [10, 5], ""output"": ""The larger number is 10"", ""hidden"": false}, {""input"": [5, 10], ""output"": ""The larger number is 10"", ""hidden"": false}, {""input"": [7, 7], ""output"": ""Both are equal"", ""hidden"": true}, {""input"": [100, -100], ""output"": ""The larger number is 100"", ""hidden"": true}]","def solve(nums):
    a, b = nums
    if a > b:
        return ""The larger number is "" + str(a)
    elif b > a:
        return ""The larger number is "" + str(b)
    else:
        return ""Both are equal"""
C1_OUTPUT_ERR_002,Concept 1: Conditionals [If-else],(B) Output,C1_OUTPUT_ERR,"Binary grade logic (Pass/Fail) is often implemented with inconsistent case (pass vs Pass), leading to testing failures.","Given a temperature in Celsius, return the Fahrenheit value formatted to exactly 2 decimal places as a string (e.g., '98.60').","[{""input"": 40, ""output"": ""Pass"", ""hidden"": false}, {""input"": 39, ""output"": ""Fail"", ""hidden"": false}, {""input"": 100, ""output"": ""Pass"", ""hidden"": true}, {""input"": 0, ""output"": ""Fail"", ""hidden"": true}, {""input"": 1, ""output"": ""Fail"", ""hidden"": true}]","def solve(score):
    if score >= 40:
        return ""Pass""
    else:
        return ""Fail"""
C1_OUTPUT_ERR_003,Concept 1: Conditionals [If-else],(B) Output,C1_OUTPUT_ERR,Sorting three variables manually involves complex nested if-else structures where it is easy to miss one of the 6 possible permutations.,"Given two numbers, return a string in the format 'The larger number is X' where X is the larger number. Return 'Both are equal' if they are the same.","[{""input"": [10, 5, 8], ""output"": [5, 8, 10], ""hidden"": false}, {""input"": [1, 1, 1], ""output"": [1, 1, 1], ""hidden"": false}, {""input"": [1, 2, 3], ""output"": [1, 2, 3], ""hidden"": true}, {""input"": [-1, -2, -3], ""output"": [-3, -2, -1], ""hidden"": true}, {""input"": [0, 0, 0], ""output"": [0, 0, 0], ""hidden"": true}]","def solve(nums):
    a, b, c = nums
    if a <= b and a <= c:
        s1 = a
        if b <= c: s2, s3 = b, c
        else: s2, s3 = c, b
    elif b <= a and b <= c:
        s1 = b
        if a <= c: s2, s3 = a, c
        else: s2, s3 = c, a
    else:
        s1 = c
        if a <= b: s2, s3 = a, b
        else: s2, s3 = b, a
    return [s1, s2, s3]"
C1_OUTPUT_ERR_004,Concept 1: Conditionals [If-else],(B) Output,C1_OUTPUT_ERR,The Pythagorean theorem requires identifying the largest side (hypotenuse) first; students often assume the third input is always the hypotenuse.,"Given a student's score, return exactly 'Pass' or 'Fail' (not 'PASS', 'pass', True, or False). Score >= 40 is Pass.","[{""input"": [3, 4, 5], ""output"": true, ""hidden"": false}, {""input"": [5, 12, 13], ""output"": true, ""hidden"": false}, {""input"": [1, 1, 1], ""output"": false, ""hidden"": true}, {""input"": [1, 2, 3], ""output"": false, ""hidden"": true}, {""input"": [-1, -2, -3], ""output"": false, ""hidden"": true}]","def solve(sides):
    a, b, c = sides
    if a >= b and a >= c:
        hyp, s2, s3 = a, b, c
    elif b >= a and b >= c:
        hyp, s2, s3 = b, a, c
    else:
        hyp, s2, s3 = c, a, b
    if hyp**2 == s2**2 + s3**2:
        return True
    else:
        return False"
C1_OUTPUT_ERR_005,Concept 1: Conditionals [If-else],(B) Output,C1_OUTPUT_ERR,Combining century and leap year logic requires complex boolean nesting or chaining; students often simplify it to just divisible by 100.,"Given three numbers, return them as a sorted tuple from smallest to largest. The output must be a tuple, not a list.","[{""input"": 2000, ""output"": true, ""hidden"": false}, {""input"": 1900, ""output"": false, ""hidden"": false}, {""input"": 2400, ""output"": true, ""hidden"": true}, {""input"": 2024, ""output"": false, ""hidden"": true}, {""input"": 0, ""output"": true, ""hidden"": true}]","def solve(year):
    is_leap = (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)
    if year % 100 == 0 and is_leap:
        return True
    else:
        return False"
C1_CONCEPT_MISTAKE_001,Concept 1: Conditionals [If-else],(J) Conceptual,C1_CONCEPT_MISTAKE,Compound threshold checks (Average >= 40 AND min score >= 20) are common traps where students only check the average condition.,"Given three numbers, determine if they can represent the sides of a right-angled triangle using the Pythagorean theorem. The student must identify which number could be the hypotenuse (largest).","[{""input"": [40, 40, 40], ""output"": true, ""hidden"": false}, {""input"": [100, 10, 10], ""output"": false, ""hidden"": false}, {""input"": [30, 30, 30], ""output"": false, ""hidden"": true}, {""input"": [1, 2, 3], ""output"": false, ""hidden"": true}, {""input"": [-1, -2, -3], ""output"": false, ""hidden"": true}]","def solve(scores):
    s1, s2, s3 = scores
    avg = (s1 + s2 + s3) / 3
    if avg >= 40 and s1 >= 20 and s2 >= 20 and s3 >= 20:
        return True
    else:
        return False"
C1_CONCEPT_MISTAKE_002,Concept 1: Conditionals [If-else],(J) Conceptual,C1_CONCEPT_MISTAKE,Converting 24-hr to 12-hr format has a distinct edge case for midnight (0:00) and noon (12:00) that students consistently mislabel.,"Given a year, determine if it is a century year (divisible by 100) AND a leap year. The student must understand this requires checking both century and leap year conditions together, not just one.","[{""input"": [13, 30], ""output"": ""01:30 PM"", ""hidden"": false}, {""input"": [0, 15], ""output"": ""12:15 AM"", ""hidden"": false}, {""input"": [12, 0], ""output"": ""12:00 PM"", ""hidden"": true}, {""input"": [10, 45], ""output"": ""10:45 AM"", ""hidden"": true}, {""input"": [100, -100], ""output"": ""88:0-100 PM"", ""hidden"": true}]","def solve(time):
    h, m = time
    period = ""AM""
    if h >= 12:
        period = ""PM""
    if h == 0:
        display_h = 12
    elif h > 12:
        display_h = h - 12
    else:
        display_h = h
    h_str = str(display_h)
    if display_h < 10: h_str = ""0"" + h_str
    m_str = str(m)
    if m < 10: m_str = ""0"" + m_str
    return h_str + "":"" + m_str + "" "" + period"
C1_CONCEPT_MISTAKE_003,Concept 1: Conditionals [If-else],(J) Conceptual,C1_CONCEPT_MISTAKE,Checkerboard logic relies on the parity of the (row + col) sum; students often try to check row parity and column parity independently.,"Given a list of 3 exam scores, return True if the student passes. A student passes only if their average is >= 40 AND no individual score is below 20. Students often check only the average.","[{""input"": [1, 1], ""output"": ""white"", ""hidden"": false}, {""input"": [1, 2], ""output"": ""black"", ""hidden"": false}, {""input"": [8, 8], ""output"": ""white"", ""hidden"": true}, {""input"": [100, -100], ""output"": ""white"", ""hidden"": true}]","def solve(pos):
    r, c = pos
    if (r + c) % 2 == 0:
        return ""white""
    else:
        return ""black"""
C1_CONCEPT_MISTAKE_004,Concept 1: Conditionals [If-else],(J) Conceptual,C1_CONCEPT_MISTAKE,"Floating point boundaries (e.g., above 37.5) require exact comparison operators; students often fail to include the boundary value (>= vs >).","Given the time in 24-hour format (hours and minutes), convert it to 12-hour format with AM/PM. Students often forget the edge case of 12:00 (noon vs midnight).","[{""input"": 37.6, ""output"": ""hot"", ""hidden"": false}, {""input"": 37.0, ""output"": ""normal"", ""hidden"": false}, {""input"": 35.0, ""output"": ""cold"", ""hidden"": true}, {""input"": 0.0, ""output"": ""cold"", ""hidden"": true}, {""input"": 1.0, ""output"": ""cold"", ""hidden"": true}]","def solve(temp):
    if temp > 37.5:
        return ""hot""
    elif temp >= 36.0:
        return ""normal""
    else:
        return ""cold"""
C1_CONCEPT_MISTAKE_005,Concept 1: Conditionals [If-else],(J) Conceptual,C1_CONCEPT_MISTAKE,Calculating area with potential float inputs requires explicit casting or trust in input types; students often use int conversion which truncates data.,"Given a chess board position (row 1-8, column 1-8), return 'black' or 'white'. Students often miss that the color pattern depends on whether the sum of row and column is even or odd.","[{""input"": [4, 5], ""output"": 20.0, ""hidden"": false}, {""input"": [3.5, 2.0], ""output"": 7.0, ""hidden"": false}, {""input"": [100, -100], ""output"": -10000.0, ""hidden"": true}]","def solve(dims):
    l, w = dims
    return float(l * w)"
C3_COMPUTATION_MATH_001,Concept 3: Loops with Lists,(D) Computation,C3_COMPUTATION_MATH,Students often fail to initialize the sum variable outside the loop or incorrectly increment the count variable by its value instead of 1.,"Given a list of numbers, return its length and the sum of all these numbers.","[{""input"": [10, 20, 30], ""output"": [3, 60], ""hidden"": false}, {""input"": [5, 5, 5], ""output"": [3, 15], ""hidden"": false}, {""input"": [], ""output"": [0, 0], ""hidden"": true}, {""input"": [0], ""output"": [1, 0], ""hidden"": true}, {""input"": [1], ""output"": [1, 1], ""hidden"": true}]","def solve(nums):
    count = 0
    total = 0
    for n in nums:
        count += 1
        total += n
    return [count, total]"`;

export async function seedQuestions() {
  const snap = await getDocs(collection(db, 'questions'));
  if (snap.size >= 40) {
    console.log('Questions already seeded with sufficient count:', snap.size);
    return;
  }

  console.log('Starting seeding process... current count:', snap.size);
  const rows: string[] = [];
  let currentRow = '';
  let inQuotesGlobal = false;
  for (let i = 0; i < csvData.length; i++) {
    const char = csvData[i];
    if (char === '"') {
      if (inQuotesGlobal && csvData[i + 1] === '"') {
        currentRow += '""';
        i++;
      } else {
        inQuotesGlobal = !inQuotesGlobal;
        currentRow += '"';
      }
    } else if (char === '\n' && !inQuotesGlobal) {
      if (currentRow.trim()) rows.push(currentRow);
      currentRow = '';
    } else {
      currentRow += char;
    }
  }
  if (currentRow.trim()) rows.push(currentRow);

  for (const line of rows) {
    if (!line.trim()) continue;
    
    // Naive CSV split that handles quoted strings
    const parts: string[] = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"') {
            if (inQuotes && line[i+1] === '"') {
                current += '"';
                i++;
            } else {
                inQuotes = !inQuotes;
            }
        } else if (char === ',' && !inQuotes) {
            parts.push(current);
            current = '';
        } else {
            current += char;
        }
    }
    parts.push(current);

    if (parts.length < 8) continue;

    const [id, concept, errorType, clusterId, trapDesc, problemText, testCaseJson, solutionCode] = parts;

    let testCases = [];
    try {
        testCases = JSON.parse(testCaseJson.replace(/""/g, '"'));
    } catch (e) {
        console.error('Failed to parse JSON for', id, e);
    }

    const questionData = {
      id,
      concept,
      errorType,
      clusterId,
      trapDesc,
      problemText,
      testCases,
      solutionCode
    };

    try {
      await setDoc(doc(db, 'questions', id), questionData);
    } catch (e) {
      console.error('Seeding failed for question', id, e);
    }
  }
  console.log('Seeding complete');
}
