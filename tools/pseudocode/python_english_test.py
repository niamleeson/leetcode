import unittest

from python_english import translate


class PseudocodeTests(unittest.TestCase):
    def test_solution_class_and_nested_helper_preserve_indentation(self):
        result = translate('''
            class Solution:
                def run(self, n):
                    def dfs(i):
                        return i
                    return dfs(n)
        ''')
        self.assertEqual(result.splitlines(), [
            'CLASS Solution',
            '    FUNCTION run(n)',
            '        FUNCTION dfs(i)',
            '            Return i',
            '',
            '        Return the result of dfs with i set to n',
        ])

    def test_order_of_recursive_work_and_print(self):
        before = translate('def down(n):\n print(n)\n if n == 0: return\n down(n - 1)')
        after = translate('def up(n):\n if n > 0: up(n - 1)\n print(n)')
        self.assertLess(before.index('Print n'), before.index('Call down'))
        self.assertLess(after.index('Call up'), after.index('Print n'))
        self.assertIn('    If n is greater than 0:\n        Call up with n set to n minus 1', after)
        self.assertIn('    If n equals 0:\n        Return to the caller', before)

    def test_knapsack_direction_bounds_and_subscripts(self):
        result = translate('''
            def update(dp, budget, price):
                for c in range(budget, price - 1, -1):
                    dp[c] = max(dp[c], dp[c - price] + 2)
                for c in range(price, budget + 1):
                    dp[c] = max(dp[c], dp[c - price] + 1)
                return dp[budget]
        ''')
        self.assertIn('For c from budget down through price:', result)
        self.assertIn('For c from price through budget:', result)
        self.assertIn('the greater of dp at c and (dp at (c minus price) plus 2)', result)
        self.assertIn('the greater of dp at c and (dp at (c minus price) plus 1)', result)
        self.assertTrue(result.endswith('Return dp at budget'))

    def test_function_arguments_cache_and_unaffordable_outcome(self):
        result = translate('''
            def solve(items, budget):
                @lru_cache(maxsize=None)
                def dfs(i, remaining):
                    if remaining < 0:
                        return float("-inf")
                    if i == len(items):
                        return 0
                    return max(dfs(i+1,remaining), 1+dfs(i,remaining-items[i]))
                return dfs(0,budget)
        ''')
        for line in ['Remember all previous results', 'FUNCTION dfs(i, remaining)',
                     '        If remaining is negative:\n            Return negative infinity',
                     'i set to i plus 1', 'remaining set to remaining minus items at i',
                     '    Return the result of dfs with i set to 0 and remaining set to budget']:
            self.assertIn(line, result)

    def test_simultaneous_assignment_and_mutation_on_nested_collections(self):
        result = translate('''
            def apply(grid, row, front, back):
                grid[row].append(back)
                front, back = back, front
                return front, back
        ''')
        self.assertIn('Append back to grid at row', result)
        self.assertIn('Swap front and back', result)
        self.assertIn('Return a tuple containing front and back', result)

    def test_fail_loudly_when_an_unhandled_statement_is_added(self):
        with self.assertRaisesRegex(ValueError, 'Unhandled Python statement.*line 2'):
            translate('def example(n):\n    async def wait():\n        pass')

    def test_slices_nested_conditions_and_order_preserve_semantics(self):
        result = translate('''
            def example(xs: list):
                while len(xs):
                    if not xs:
                        break
                    else:
                        if xs[0] in xs[1:]:
                            return xs[::-1]
                return []
        ''')
        self.assertIn('While xs is not empty:', result)
        self.assertIn('If xs is empty:', result)
        self.assertIn('Otherwise:\n            If xs at 0 is in the portion of xs starting at 1:', result)
        self.assertIn('                Return xs in reverse order', result)


if __name__ == '__main__':
    unittest.main()
