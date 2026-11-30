const e={175:{pseudocode:{sql:`QUERY Combine Two Tables
    Begin with every person
    Attach an address when its person ID matches
    Return names and address fields, leaving missing addresses empty`,python:`FUNCTION combine_two_tables(person, address)
    Return the result of calling merge on pd with left set to person, right set to address, how set to "left", and on set to "personId" at a list containing "firstName", "lastName", "city", and "state"`}},176:{pseudocode:{sql:`QUERY Second Highest Salary
    List distinct salaries from highest to lowest
    Skip the first salary and take the next
    Return a missing value if there is no second distinct salary`,python:`FUNCTION second_highest_salary(employee)
    Set unique salaries to the result of calling drop_duplicates on employee at "salary" with no arguments
    Set second highest to the last item in the result of calling nlargest on unique salaries with 2’s iloc if the length of unique salaries is at least 2, otherwise no value
    If second highest has no value:
        Return the result of calling DataFrame on pd with a map with "SecondHighestSalary" mapped to a list containing no value
    Set result df to the result of calling DataFrame on pd with a map with "SecondHighestSalary" mapped to a list containing second highest
    Return result df`}},177:{pseudocode:{sql:`QUERY Nth Highest Salary
    List distinct salaries from highest to lowest
    Skip one fewer salary than the requested rank
    Return the next salary, or a missing value if the rank is absent`,python:`FUNCTION nth_highest_salary(employee, N)
    If N is less than 1:
        Return the result of calling DataFrame on pd with a map with ("getNthHighestSalary(" plus N as text) plus ")" mapped to a list containing no value
    Set unique salaries to the result of calling unique on employee’s salary with no arguments
    If the length of unique salaries is less than N:
        Return the result of calling DataFrame on pd with a list containing no value and columns set to a list containing text formed by joining "getNthHighestSalary(", the text of N, and ")"
    Otherwise:
        Set salary to a sorted copy of unique salaries in descending order at (N minus 1)
        Return the result of calling DataFrame on pd with a list containing salary and columns set to a list containing text formed by joining "getNthHighestSalary(", the text of N, and ")"`}},178:{pseudocode:{sql:`QUERY Rank Scores
    Read scores from highest to lowest
    Give equal scores one rank and increase rank only for the next distinct score
    Return a rank with every original score`,python:`FUNCTION order_scores(scores)
    Set scores at "rank" to the result of calling rank on scores at "score" with method set to "dense" and ascending set to false
    Set result df to the result of calling sort_values on the result of calling drop on scores with "id" and axis set to 1 with by set to "score" and ascending set to false
    Return result df`}},180:{pseudocode:{sql:`QUERY Consecutive Numbers
    Match three rows with consecutive IDs
    Require the same value in all three
    Return each qualifying value once`,python:`FUNCTION consecutive_numbers(logs)
    Set all the same to a function taking lst and returning the result of calling nunique on lst with no arguments equals 1
    Set logs at "is_consecutive" to the result of calling apply on the result of calling rolling on logs at "num" with window set to 3, center set to true, and min periods set to 3 with all the same
    Return the result of calling rename on the result of calling drop_duplicates on the result of calling query on logs with "is_consecutive == 1.0" at a list containing "num" with no arguments with columns set to a map with "num" mapped to "ConsecutiveNums"`}},181:{pseudocode:{sql:`QUERY Employees Earning More Than Their Managers
    Match each employee to their own manager
    Compare the two salaries
    Return employee names only when the employee earns more`,python:`FUNCTION find_employees(employee)
    Set merged to the result of calling merge on employee with employee, left on set to "managerId", right on set to "id", and suffixes set to a tuple containing empty text and "_manager"
    Set result to the entry for (merged at "salary" is greater than merged at "salary_manager", a list containing "name") in merged
    Set result’s columns to a list containing "Employee"
    Return result`}},182:{pseudocode:{sql:`QUERY Duplicate Emails
    Group people by email address
    Count rows in each group
    Return addresses with more than one occurrence`,python:`FUNCTION duplicate_emails(person)
    Set results to the result of calling DataFrame on pd with no arguments
    Set results to person’s loc at the key (the result of calling duplicated on person with subset set to a list containing "email" and a list containing "email")
    Return the result of calling drop_duplicates on results with no arguments`}},183:{pseudocode:{sql:`QUERY Customers Who Never Order
    Collect customer IDs that occur in orders
    Keep customers whose ID is absent from that collection
    Return their names`,python:`FUNCTION find_customers(customers, orders)
    Set df to customers at the result of calling isin on customers at "id" with orders at "customerId" with every bit flipped
    Set df to the result of calling rename on df at a list containing "name" with columns set to a map with "name" mapped to "Customers"
    Return df`}},184:{pseudocode:{sql:`QUERY Department Highest Salary
    Find the maximum salary separately for every department
    Match employees whose salary equals their own department's maximum
    Return department and employee names, including every tie`,python:`FUNCTION department_highest_salary(employee, department)
    Set merged to the result of calling merge on employee with department, left on set to "departmentId", and right on set to "id"
    Set max salaries to the result of calling transform on the result of calling groupby on merged with "departmentId" at "salary" with "max"
    Set top earners to merged at merged at "salary" equals max salaries
    Set result to the result of calling copy on top earners at a list containing "name_y", "name_x", and "salary" with no arguments
    Set result’s columns to a list containing "Department", "Employee", and "Salary"
    Return result`}},185:{pseudocode:{sql:`QUERY Department Top Three Salaries
    Match each employee to their department
        Count distinct higher salaries inside that same department
        Keep the employee when fewer than three distinct salaries are higher
    Return every qualifying employee, including ties`,python:`FUNCTION top_three_salaries(employee, department)
    Set salary cutoff to the result of calling min on the result of calling groupby on the result of calling nlargest on the result of calling groupby on the result of calling drop_duplicates on employee with a list containing "salary" and "departmentId" with "departmentId" at "salary" with 3 with "departmentId" with no arguments
    Set employee at "Department" to the entry for ("name", employee at "departmentId") in the result of calling set_index on department with "id"’s values
    Set employee at "cutoff" to salary cutoff at employee at "departmentId"’s values
    Return the result of calling rename on employee at employee at "salary" is at least employee at "cutoff" with columns set to a map with "name" mapped to "Employee" and "salary" mapped to "Salary" at a list containing "Department", "Employee", and "Salary"`}},196:{pseudocode:{sql:`QUERY Delete Duplicate Emails
    Group people by email and keep the smallest ID in each group
    Delete every row whose ID is outside this retained set`,python:`FUNCTION delete_duplicate_emails(person)
    Call sort_values on person with by set to "id", ascending set to true, and inplace set to true
    Call drop_duplicates on person with subset set to "email", keep set to "first", and inplace set to true`}},262:{pseudocode:{sql:`QUERY Trips and Users
    Attach both the client and driver to each trip
    Keep trips within the requested dates only when neither participant is banned
    For each day, average the cancellation indicator and round to two decimals`,python:`FUNCTION trips_and_users(trips, users)
    Set trips to the result of calling rename on trips at the result of calling between on trips at "request_at" with "2013-10-01" and "2013-10-03" with columns set to a map with "request_at" mapped to "Day"
    Set df client to the result of calling rename on the result of calling drop on the result of calling merge on pd with trips, users, left on set to "client_id", right on set to "users_id", and how set to "left" with a list containing "users_id" and "role" and axis set to 1 with columns set to a map with "banned" mapped to "banned_client"
    Set df driver to the result of calling rename on the result of calling drop on the result of calling merge on pd with trips, users, left on set to "driver_id", right on set to "users_id", and how set to "left" with a list containing "users_id" and "role" and axis set to 1 with columns set to a map with "banned" mapped to "banned_driver"
    Set df to the result of calling merge on pd with df client, df driver, left on set to a list containing "id", "driver_id", "client_id", "city_id", "status", and "Day", right on set to a list containing "id", "driver_id", "client_id", "city_id", "status", and "Day", and how set to "left"
    Set df to df at (df at "banned_client" equals "No" bitwise AND df at "banned_driver" equals "No")
    Set df at "status_cancelled" to the result of calling contains on df at "status"’s str with "cancelled"
    Set df to df at a list containing "Day" and "status_cancelled"
    Set df to the result of calling agg on the result of calling groupby on df with "Day" with a map with "status_cancelled" mapped to a list containing a tuple containing "total_cancelled" and "sum" and a tuple containing "total" and "count"
    Set df’s columns to the result of calling droplevel on df’s columns with no arguments
    Set df to the result of calling reset_index on df with no arguments
    Set df at "Cancellation Rate" to the result of calling round on df at "total_cancelled" divided by df at "total" with 2
    Return df at a list containing "Day" and "Cancellation Rate"`}},511:{pseudocode:{sql:`QUERY Game Play Analysis I
    Group activity records by player
    Find the earliest event date in each group
    Return one first login per player`,python:`FUNCTION game_analysis(activity)
    Return the result of calling reset_index on the result of calling agg on the result of calling groupby on activity with "player_id" with first login set to a tuple containing "event_date" and "min" with no arguments`}},550:{pseudocode:{sql:`QUERY Game Play Analysis IV
    Find the first login date for each player
    Look for that player's activity exactly one day later, retaining those with no return
    Average the return indicator and round to two decimals`,python:`FUNCTION gameplay_analysis(activity)
    Set activity at "first" to the result of calling transform on the result of calling groupby on activity with "player_id"’s event date with min
    Set activity 2nd day to activity at activity at "first" plus the result of calling DateOffset on pd with 1 equals activity at "event_date"
    Return the result of calling DataFrame on pd with a map with "fraction" mapped to a list containing the result of calling round with the length of activity 2nd day divided by the result of calling nunique on activity’s player id with no arguments and 2`}},570:{pseudocode:{sql:`QUERY Managers with at Least 5 Direct Reports
    Count employees grouped by their manager ID
    Keep managers with at least five direct reports
    Look up and return their names`,python:`FUNCTION find_managers(employee)
    Set manager report count to the result of calling reset_index on the result of calling size on the result of calling groupby on employee with "managerId" with no arguments with name set to "directReports"
    Set result to manager report count at manager report count at "directReports" is at least 5
    Set result to the result of calling merge on result with employee at a list containing "id" and "name", left on set to "managerId", right on set to "id", and how set to "inner"
    Set result to result at a list containing "name"
    Return result`}},577:{pseudocode:{sql:`QUERY Employee Bonus
    Keep every employee and attach a bonus when available
    Treat no bonus as zero when applying the threshold
    Return qualifying names with their original bonus values`}},584:{pseudocode:{sql:`QUERY Find Customer Referee
    Treat a missing referee as a value other than two
    Discard customers referred by customer two
    Return the remaining names`}},585:{pseudocode:{sql:`QUERY Investments in 2016
    Count how many policies share each prior insured value and each location
    Keep rows whose prior value repeats and whose location is unique
    Sum the current insured values and round to two decimals`}},586:{pseudocode:{sql:`QUERY Customer Placing the Largest Number of Orders
    Group orders by customer and count each group
    Order customers by decreasing order count
    Return the first customer`}},595:{pseudocode:{sql:`QUERY Big Countries
    Inspect each country
        Keep countries that reach either the area threshold or the population threshold
    Return their names, populations and areas`}},596:{pseudocode:{sql:`QUERY Classes With at Least 5 Students
    Group enrollments by class
    Count the rows in each group
    Return the classes with at least five`}},602:{pseudocode:{sql:`QUERY Friend Requests II: Who Has the Most Friends
    Count each friendship once from each participant's perspective
    Group by person and count their friends
    Return the person with the largest total`}},607:{pseudocode:{sql:`QUERY Sales Person
    Begin with every salesperson and attach orders and company names
    Count orders for RED per salesperson, including zero for no orders
    Return people whose count is zero`}},608:{pseudocode:{sql:`QUERY Tree Node
    For each tree node
        Label a node without a parent as Root
        Otherwise label it Inner if any row names it as parent and Leaf if none does`}},610:{pseudocode:{sql:`QUERY Triangle Judgement
    For each triple of side lengths
        Test whether every pair sums to more than the remaining side
    Return the sides and their Yes or No classification`}},619:{pseudocode:{sql:`QUERY Biggest Single Number
    Group equal numbers and discard groups larger than one
    Return the largest remaining number, or a missing value if none remains`}},620:{pseudocode:{sql:`QUERY Not Boring Movies
    Keep movies with an odd ID and a description other than boring
    Sort the survivors by descending rating
    Return their rows`}},626:{pseudocode:{sql:`QUERY Exchange Seats
    Pair each odd seat with its following even seat
    Look up the student from the partner seat
    Keep the original student if the final seat has no partner
    Return rows in seat order`}},627:{pseudocode:{sql:`QUERY Swap Sex of Employees
    For each salary record
        Replace its stored sex with the other permitted value
    Apply both directions in one update`}},1045:{pseudocode:{sql:`QUERY Customers Who Bought All Products
    Count all available products
    Count the distinct products purchased per customer
    Return customers whose count reaches the catalog total`}},1050:{pseudocode:{sql:`QUERY Actors and Directors Who Cooperated At Least Three Times
    Group credits by the pair of actor and director
    Count how many credits belong to each pair
    Return pairs with at least three`}},1068:{pseudocode:{sql:`QUERY Product Sales Analysis I
    Match each sale to the product with the same ID
    Return the product name with that sale's year and price`}},1070:{pseudocode:{sql:`QUERY Product Sales Analysis III
    Find the first sales year for each product
    Keep all sales matching the product and that first year
    Return year, quantity and price`}},1075:{pseudocode:{sql:`QUERY Project Employees I
    Match each project assignment to its employee
    Average experience within each project
    Round each result to two decimals`}},1084:{pseudocode:{sql:`QUERY Sales Analysis III
    Join each sale to the product it describes
    For each product, compare all sales with sales in the requested quarter
    Return products for which every sale falls in the quarter`}},1141:{pseudocode:{sql:`QUERY User Activity for the Past 30 Days I
    Keep activity in the thirty days ending July twenty-seventh, 2019
    Group by day and count each active user once on that day
    Return days with activity`}},1148:{pseudocode:{sql:`QUERY Article Views I
    Keep views in which the viewer is also the author
    Keep each matching author once
    Return the IDs in ascending order`}},1164:{pseudocode:{sql:`QUERY Product Price at a Given Date
    Collect every product ID
    Find the latest price change on or before the target date per product
    Attach that price and use ten where no applicable change exists`}},1174:{pseudocode:{sql:`QUERY Immediate Food Delivery II
    Find each customer's first order date
    Keep those orders and test whether the requested delivery date equals the order date
    Convert the fraction of immediate orders to a rounded percentage`}},1193:{pseudocode:{sql:`QUERY Monthly Transactions I
    Group transactions by month and country
    Count all transactions and all approvals
    Sum all amounts and separately sum only approved amounts`}},1204:{pseudocode:{sql:`QUERY Last Person to Fit in the Bus
    For each queue position, collect everyone at or before that turn
    Sum their weights and keep positions within the weight limit
    Return the last eligible person's name`}},1211:{pseudocode:{sql:`QUERY Queries Quality and Percentage
    Group records with a query name by that name
    Average rating divided by position for quality
    Compute the percentage of ratings below three
    Round both measures to two decimals`}},1251:{pseudocode:{sql:`QUERY Average Selling Price
    Match sales to the price interval covering the purchase date
    For each product, total both revenue and units
    Divide revenue by units, or use zero for a product without sales
    Round to two decimals`}},1280:{pseudocode:{sql:`QUERY Students and Examinations
    Form every combination of student and subject
    Attach matching exam rows, preserving combinations with none
    Count actual exams per pair
    Return pairs in student and subject order`}},1321:{pseudocode:{sql:`QUERY Restaurant Growth
    Sum all payments separately for each day
    For each day, add its total to the six preceding daily totals
    Discard incomplete initial windows and return each full sum and seven-day average`}},1327:{pseudocode:{sql:`QUERY List the Products Ordered in a Period
    Join each order to its product
    Keep orders from February 2020
    Sum units per product and return products reaching one hundred`}},1341:{pseudocode:{sql:`QUERY Movie Rating
    Count reviews per user and select the most prolific, breaking ties by name
    Average February 2020 ratings per movie and select the highest, breaking ties by title
    Return the selected user followed by the movie`}},1378:{pseudocode:{sql:`QUERY Replace Employee ID With The Unique Identifier
    Keep every employee
    Attach the unique identifier when one exists
    Return that identifier and the employee name`}},1407:{pseudocode:{sql:`QUERY Top Travellers
    Keep every user and attach all of their rides
    Sum ride distance per user, using zero for a user without rides
    Order by distance descending and name ascending`}},1484:{pseudocode:{sql:`QUERY Group Sold Products By The Date
    Group sales by date
    Count distinct products and collect distinct product names for each date
    Return one row per date in chronological order`}},1517:{pseudocode:{sql:`QUERY Find Users With Valid E-Mails
    Require an initial letter and only permitted characters before the at sign
    Require the exact lowercase leetcode.com domain through the end
    Return users whose addresses pass both checks`,python:`FUNCTION valid_emails(users)
    Start pattern at "^[A-Za-z][A-Za-z0-9_.-]*@leetcode\\\\.com$"
    Set mask to the result of calling match on users at "mail"’s str with pattern, flags set to 0, and na set to false
    Return users’s loc at the key (mask and a list containing "user_id", "name", and "mail")`}},1527:{pseudocode:{sql:`QUERY Patients With a Condition
    Inspect each patient's condition list
        Look for DIAB1 at the beginning of a condition token
    Return the matching patient rows`}},1581:{pseudocode:{sql:`QUERY Customer Who Visited but Did Not Make Any Transactions
    Collect visits that have a transaction
    Keep only visits outside that collection
    Count the remaining visits per customer`}},1633:{pseudocode:{sql:`QUERY Percentage of Users Attended a Contest
    Count all registered users once
    For each contest, divide its registration count by that total and convert to a percentage
    Round to two decimals, order highest first and break ties by contest ID`}},1661:{pseudocode:{sql:`QUERY Average Time of Process per Machine
    Group events by machine
        Count each start timestamp negatively and each end timestamp positively
        Double their average because each process contributes two events
    Round the mean duration to three decimals`}},1667:{pseudocode:{sql:`QUERY Fix Names in a Table
    For each user
        Capitalize the first letter and lowercase the remainder
    Return user IDs and normalized names in ID order`}},1683:{pseudocode:{sql:`QUERY Invalid Tweets
    Count characters in each tweet
        If the count exceeds fifteen, keep its ID
    Return the invalid tweet IDs`}},1693:{pseudocode:{sql:`QUERY Daily Leads and Partners
    Group records by day and manufacturer
    Count distinct leads and distinct partners separately
    Return both counts for every group`}},1729:{pseudocode:{sql:`QUERY Find Followers Count
    Group follower rows by the user being followed
    Count the followers in each group
    Return counts in user ID order`}},1731:{pseudocode:{sql:`QUERY The Number of Employees Which Report to Each Employee
    Match each direct report to its manager
    Group the matched reports by manager
    Count them and round their average age
    Order by manager ID`}},1741:{pseudocode:{sql:`QUERY Find Total Time Spent by Each Employee
    For each attendance interval, subtract arrival time from departure time
    Group by employee and day
    Add the durations within each group`}},1757:{pseudocode:{sql:`QUERY Recyclable and Low Fat Products
    Inspect each product
        Keep its ID only if it is both low fat and recyclable
    Return the selected IDs`,python:`FUNCTION find_products(products)
    Set rs to products at (products at "low_fats" equals "Y" bitwise AND products at "recyclable" equals "Y")
    Set rs to rs at a list containing "product_id"
    Return rs`}},1789:{pseudocode:{sql:`QUERY Primary Department for Each Employee
    Keep each employee's explicitly marked primary department
    Also keep the sole department of each employee with only one assignment
    Combine the results and remove duplicate rows`}},1873:{pseudocode:{sql:`QUERY Calculate Special Bonus
    For each employee
        Pay zero bonus for an even ID or a name beginning with M
        Otherwise use the salary as the bonus
    Order the result by employee ID`}},1907:{pseudocode:{sql:`QUERY Count Salary Categories
    Create a row for each of the three salary categories
    Assign every income to its category and count the accounts
    Attach counts to all three categories, filling an absent count with zero`}},1934:{pseudocode:{sql:`QUERY Confirmation Rate
    Keep all signed-up users and attach their confirmation requests
    Divide confirmed requests by total requests for each user
    Use zero when there are no requests and round to two decimals`}},1978:{pseudocode:{sql:`QUERY Employees Whose Manager Left the Company
    Look up the manager row for each employee
    Keep employees below the salary limit who name a manager but have no matching manager row
    Return IDs in ascending order`}},2356:{pseudocode:{sql:`QUERY Number of Unique Subjects Taught by Each Teacher
    Group assignments by teacher
    Count distinct subjects across all departments for that teacher
    Return one count per teacher`}}};export{e as default};
