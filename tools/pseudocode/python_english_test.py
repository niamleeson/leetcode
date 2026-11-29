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
            'FUNCTION run(n)',
            '    FUNCTION dfs(i)',
            '        Return i',
            '',
            '    Return the result of exploring with dfs using i set to n',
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
        self.assertIn('using price and adding 2 to the result for the remaining amount gives a larger total', result)
        self.assertIn('using price and adding 1 to the result for the remaining amount gives a larger total', result)
        self.assertTrue(result.endswith('Return the table result for budget'))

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
                     'the next position for i', 'remaining set to remaining minus items at i',
                     '    Return the result of exploring with dfs using i set to 0 and remaining set to budget']:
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
        self.assertIn('Otherwise:\n            If the first entry in xs is in the portion of xs starting at 1:', result)
        self.assertIn('                Return xs in reverse order', result)

    def test_windows_explain_why_length_is_tracked(self):
        result = translate("""
            def longest(nums):
                left = best = 0
                for right in range(len(nums)):
                    if nums[right] < 0:
                        left = right + 1
                    else:
                        best = max(best, right - left + 1)
                return best
        """)
        self.assertIn('Update best if this window is longer', result)
        self.assertNotIn('right minus left', result)
        ordinary = translate('def change(a, b): return a - b + 1')
        self.assertNotIn('window', ordinary)
        numeric = translate('def interval(lo, hi): return hi - lo + 1')
        self.assertIn('the number of integers from lo through hi', numeric)
        self.assertNotIn('window', numeric)

    def test_binary_search_bounds_follow_the_exact_midpoint_and_inclusivity(self):
        result = translate("""
            def find(nums, x):
                lo, hi = 0, len(nums)
                while lo < hi:
                    mid = lo + (hi - lo) // 2
                    if nums[mid] < x:
                        lo = mid + 1
                    else:
                        hi = mid
                return lo
        """)
        self.assertIn('Choose the middle of the remaining range', result)
        self.assertIn('starting just after the midpoint', result)
        self.assertIn('with the midpoint as the new upper bound', result)
        self.assertIn('While the lower bound is below the upper bound', result)
        unrelated = translate('def split(a, b):\n mid = a + b // 2\n return mid')
        self.assertNotIn('middle of the remaining range', unrelated)

    def test_cache_and_backtracking_distinguish_an_undo_from_a_lookup(self):
        result = translate("""
            def solve(path, memo, key):
                def backtrack():
                    path.append(key)
                    if key in memo:
                        return memo[key]
                    path.pop()
                    memo[key] = 0
                return backtrack()
        """)
        self.assertIn('Extend path with the choice key', result)
        self.assertIn('the state for key already has a saved answer', result)
        self.assertIn('Undo the last choice in path', result)
        self.assertIn('Save 0 as the answer for the state for key', result)
        self.assertIn('Return the saved answer for the state for key', result)

    def test_frequency_updates_keep_the_actual_lookup_key(self):
        result = translate("""
            def f(counts, x, y):
                counts[x] = counts.get(x, 0) + 1
                counts[x] = counts.get(y, 0) + 1
        """)
        self.assertEqual(result.count('Add one to the count for x'), 1)
        self.assertIn('the value for y', result)

    def test_grid_directions_use_referenced_coordinates_and_lexical_scope(self):
        result = translate("""
            def flood(grid):
                def dfs(r, c):
                    if grid[r][c]:
                        dfs(r+1, c)
                        dfs(r, c-1)
                def helper(r, c):
                    return r + c
                dfs(0, 0)
        """)
        self.assertIn('Explore the adjacent cell below', result)
        self.assertIn('Explore the adjacent cell to the left', result)
        self.assertIn('FUNCTION helper(r, c)', result)

    def test_slices_heap_pop_and_single_evaluation_of_shared_elements(self):
        result = translate("""
            def replace(xs, i, j, n):
                xs[i:j] = []
                children = [[]] * n
                return children
        """)
        self.assertIn('portion of xs starting at i stopping before j', result)
        self.assertIn('slots referring to the same initial value', result)

    def test_dp_choice_keeps_cost_and_objective_and_does_not_assume_coin_reuse(self):
        result = translate("""
            def coinChange(coins, amount):
                dp = [float('inf')] * (amount + 1)
                dp[0] = 0
                for a in range(1, amount + 1):
                    for c in coins:
                        if c <= a:
                            dp[a] = min(dp[a], dp[a-c] + 1)
                return dp[amount]
        """)
        self.assertIn('Use zero coins to make an amount of zero', result)
        self.assertIn('Keep this choice if it uses fewer coins', result)
        self.assertIn('Return the fewest coins needed for amount', result)
        unrelated = translate('def f(x, i):\n x[i] = min(x[0], x[i-1])')
        self.assertNotIn('if it is smaller than the current value', unrelated)

    def test_cardinal_neighbors_and_offset_coordinates_keep_direction(self):
        result = translate("""
            def check(grid, r, c):
                here = grid[r][c]
                return [grid[r-1][c], grid[r][c+1], grid[r+1][c-1]]
        """)
        self.assertIn('cell above the current cell', result)
        self.assertIn('cell to the right of the current cell', result)
        self.assertIn('cell below and to the left of the current cell', result)
        composite = translate('def f(grid, x, c): return grid[2*x - 1][c]')
        self.assertNotIn('above the current cell', composite)

    def test_map_comprehension_checks_filters_before_each_dependent_loop(self):
        result = translate("""
            def f(xs):
                return {key: item for key in xs if key for item in xs[key] if item}
        """)
        self.assertIn(
            'For each key in xs:\n'
            '            If key:\n'
            '                For each item in xs at key:\n'
            '                    If item:\n'
            '                        Use key as the key and record item for it',
            result)
        self.assertTrue(result.endswith('Return the completed map'))
        generator = translate('def f(xs): return (x for x in xs if x)')
        self.assertNotIn('Build a new', generator)

    def test_rank_projection_preserves_the_original_input_order(self):
        result = translate("""
            def rank_numbers(nums):
                rank = {}
                for i, n in enumerate(sorted(nums)):
                    if n not in rank:
                        rank[n] = i
                return [rank[n] for n in nums]
        """)
        self.assertIn('Record i as the rank of n', result)
        self.assertIn('Return the saved ranks for each value in nums, in iteration order', result)
        filtered = translate('def f(nums, rank): return [rank[n] for n in nums if n > 2]')
        self.assertIn('If n is greater than 2:', filtered)

    def test_graph_edges_and_heap_discards_carry_the_action(self):
        result = translate("""
            def route(graph, heap, u, v, cost):
                graph[u].append((v, cost))
                heapq.heappop(heap)
                return graph[u]
        """)
        self.assertIn('Record a connection from u to v carrying cost', result)
        self.assertIn('Discard the entry with the smallest key from heap', result)
        self.assertIn('Return the connections from u in graph', result)
        indexed = translate('def f(graph, i): return graph[i]')
        self.assertNotIn('connections', indexed)

    def test_map_keys_remain_values_when_list_neighbors_are_recognized(self):
        numbers = translate('def f(nums: list, i): return nums[i-1]')
        self.assertIn('entry before position i in nums', numbers)
        lookup = translate('def f(values: dict, i): return values[i-1]')
        self.assertIn('value recorded for (i minus 1) in values', lookup)
        self.assertNotIn('before position', lookup)


if __name__ == '__main__':
    unittest.main()
