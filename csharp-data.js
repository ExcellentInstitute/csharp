// csharp-data.js
// Excellent Institute - Ultimate C# & .NET Programming Masterclass Syllabus (12 Chapters + Chapter 13 Deep Mode)

const csharpBookData = [
    // =========================================================================
    // PART A: CORE C# FUNDAMENTALS (CHAPTERS 1 - 6)
    // =========================================================================
    {
        id: "chapter1",
        title: "Chapter 1: C# Introduction, .NET Setup, Syntax & Output",
        topics: [
            {
                heading: "What is C# & the Modern .NET Platform?",
                text: "<strong>C#</strong> (pronounced <em>'C-Sharp'</em>) is a modern, strongly typed, object-oriented programming language developed by Microsoft in 2000. Today, C# runs on open-source, cross-platform <strong>.NET</strong> (Windows, macOS, and Linux)—powering <strong>enterprise web APIs &amp; websites</strong> (ASP.NET Core), <strong>2D/3D video games</strong> (Unity Engine), <strong>desktop apps</strong> (WPF / WinUI), <strong>cloud microservices</strong> (Azure), and <strong>mobile apps</strong> (.NET MAUI). C# compiles to Intermediate Language (IL) and is Just-In-Time (JIT) compiled into fast native machine code by the .NET CLR (Common Language Runtime), with automatic Garbage Collection managing memory safely.",
                shortcut: "Create & run a .NET project: dotnet new console -n MyApp && cd MyApp && dotnet run",
                imgSrc: "images/cs-01-intro.jpg"
            },
            {
                heading: "Anatomy of a C# Program & Top-Level Statements",
                text: "Every C# statement ends with a semicolon (<code>;</code>) and blocks are enclosed in curly braces (<code>{ }</code>). C# is strictly <strong>case-sensitive</strong> (<code>Console</code> ≠ <code>console</code>). Traditionally, C# programs define a <code>namespace</code>, a <code>class Program</code>, and an entry method <code>static void Main(string[] args)</code>. Since <strong>C# 9 (.NET 6+)</strong>, you can also write clean <strong>Top-Level Statements</strong> directly in <code>Program.cs</code> (like <code>Console.WriteLine(\"Hello!\");</code>) without extra boilerplate—the compiler generates the <code>Main</code> method behind the scenes automatically!",
                shortcut: "using System;  |  static void Main(string[] args) { Console.WriteLine(\"Hi!\"); }",
                imgSrc: "images/cs-02-syntax.jpg"
            },
            {
                heading: "Printing Text & Numbers (WriteLine vs Write)",
                text: "Use the built-in <code>Console</code> class (inside the <code>System</code> namespace) to print output:<br>• <strong><code>Console.WriteLine(...)</code>:</strong> Prints your text or calculation and automatically moves to a <strong>new line</strong>.<br>• <strong><code>Console.Write(...)</code>:</strong> Prints on the <strong>exact same line</strong> without adding a line break (great for input prompts like <code>Enter name: </code>).<br>• <strong>Numbers &amp; Math:</strong> Write numbers without quotes so C# evaluates them: <code>Console.WriteLine(25 + 15);</code> prints <code>40</code>.",
                shortcut: "Console.WriteLine(\"Total: \" + (25 + 15)); | Console.Write(\"No newline\");",
                imgSrc: "images/cs-03-output.jpg"
            },
            {
                heading: "Comments & XML Documentation Comments",
                text: "Comments are ignored by the C# compiler and explain your intent cleanly:<br>• <strong>Single-line comment:</strong> Starts with <code>//</code>.<br>• <strong>Multi-line comment:</strong> Wrapped inside <code>/* ... */</code>.<br>• <strong>XML Doc comment:</strong> Starts with triple slashes <code>///</code> right above a class or method so Visual Studio and VS Code show live IntelliSense tooltips for your own code!",
                shortcut: "// Single-line  |  /* Multi-line */  |  /// <summary>XML Doc</summary>",
                imgSrc: "images/cs-04-comments.jpg"
            }
        ]
    },
    {
        id: "chapter2",
        title: "Chapter 2: Variables, Data Types, var, Casting & Input",
        topics: [
            {
                heading: "Variables, Constants (const) & Naming Conventions",
                text: "Every C# variable declares its data type: <code>int age = 20;</code>. Declare multiple variables of the same type cleanly in one line: <code>int x = 5, y = 10, z = 15;</code>. Mark unchangeable compile-time values with <code>const</code> (e.g., <code>const double Pi = 3.14159;</code>). Standard Microsoft C# naming conventions use <strong>camelCase</strong> for local variables (<code>studentMarks</code>) and <strong>PascalCase</strong> for classes, methods, and properties (<code>CalculateBill</code>).",
                shortcut: "const decimal GstRate = 0.18M;  // Use camelCase for locals, PascalCase for methods",
                imgSrc: "images/cs-05-variables.jpg"
            },
            {
                heading: "Built-In Data Types & Exact Type Suffixes",
                text: "• <strong>Whole Numbers:</strong> <code>int</code> (4 bytes, up to ~2.1 billion) and <code>long</code> (8 bytes, suffix <code>L</code>: <code>1400000000L</code>).<br>• <strong>Decimals:</strong> <code>float</code> (4 bytes, ~7 digits, suffix <code>F</code>: <code>5.75F</code>), <code>double</code> (8 bytes, ~15 digits, default decimal), and <strong><code>decimal</code></strong> (16 bytes, ~28–29 exact base-10 digits, suffix <code>M</code>: <code>499.50M</code> — ALWAYS use <code>decimal</code> for money/rupees/billing!).<br>• <strong>Other Core Types:</strong> <code>char</code> (2-byte UTF-16 single character in single quotes <code>'A'</code>), <code>bool</code> (<code>true</code> or <code>false</code>), and <code>string</code> (text in double quotes).",
                shortcut: "int | long (L) | float (F) | double | decimal (M for money!) | char ('A') | bool | string",
                imgSrc: "images/cs-06-datatypes.jpg"
            },
            {
                heading: "Type Inference (var) & Type Casting",
                text: "• <strong><code>var</code> Keyword:</strong> Lets the compiler infer a local variable's exact static type from the right-hand side (<code>var score = 95;</code> is strictly an <code>int</code>). A <code>var</code> variable MUST be initialized immediately.<br>• <strong>Implicit Casting (Safe, widening):</strong> <code>char → int → long → float → double</code> happens automatically.<br>• <strong>Explicit Casting (Narrowing):</strong> Put the target type in parentheses: <code>int n = (int)9.85;</code> (truncates to <code>9</code>). Also use <code>Convert.ToInt32()</code>, <code>Convert.ToDouble()</code>, or <code>.ToString()</code>.",
                shortcut: "var avg = (double)total / count;  |  int whole = (int)9.85;  // -> 9",
                imgSrc: "images/cs-07-casting.jpg"
            },
            {
                heading: "Reading User Input Safely (ReadLine & TryParse)",
                text: "<code>Console.ReadLine()</code> reads an entire line of keyboard input (including spaces!) and returns a nullable string (<code>string?</code>). To convert text into a number safely:<br>• Quick conversion: <code>int age = Convert.ToInt32(Console.ReadLine());</code> (throws <code>FormatException</code> if the user types letters!).<br>• <strong>Production-safe way:</strong> Use <code>int.TryParse(input, out int age)</code> which returns <code>true</code> on success and <code>false</code> instead of crashing!",
                shortcut: "if (int.TryParse(Console.ReadLine(), out int age)) { ... }",
                imgSrc: "images/cs-08-input.jpg"
            }
        ]
    },
    {
        id: "chapter3",
        title: "Chapter 3: Operators, Math, Strings & StringBuilder",
        topics: [
            {
                heading: "Arithmetic, Assignment, Comparison & Logical Operators",
                text: "• <strong>Arithmetic:</strong> <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> (integer division if both operands are integers: <code>7 / 2 == 3</code>), <code>%</code> (remainder), plus <code>++</code> and <code>--</code>.<br>• <strong>Assignment:</strong> <code>=</code>, <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>%=</code>.<br>• <strong>Comparison &amp; Logical:</strong> <code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>, and short-circuit logical operators <code>&amp;&amp;</code> (AND), <code>||</code> (OR), <code>!</code> (NOT).",
                shortcut: "&& (AND) | || (OR) | ! (NOT) | Always check bounds with (age >= 18 && age <= 60)",
                imgSrc: "images/cs-09-operators.jpg"
            },
            {
                heading: "C# Math Class (System.Math)",
                text: "The built-in <code>Math</code> class provides fast numerical helpers without extra imports:<br>• <code>Math.Max(a, b)</code> &amp; <code>Math.Min(a, b)</code><br>• <code>Math.Sqrt(64)</code> → <code>8</code> | <code>Math.Pow(2, 5)</code> → <code>32</code><br>• <code>Math.Abs(-4.7)</code> → <code>4.7</code> | <code>Math.Round(9.6)</code> → <code>10</code> | <code>Math.Ceiling(4.1)</code> → <code>5</code> | <code>Math.Floor(4.9)</code> → <code>4</code>.",
                shortcut: "Math.Sqrt(64) | Math.Pow(2, 5) | Math.Round(4.567, 2) | Math.Max(x, y)",
                imgSrc: "images/cs-10-math.jpg"
            },
            {
                heading: "Strings, $ Interpolation, Verbatim @ & Methods",
                text: "C# <strong>String Interpolation</strong> (<code>$\"...\"</code>) is the cleanest way to embed variables and format specifiers: <code>$\"Bill: ₹{amount:N2}\"</code>! Prefix Windows paths with <code>@</code> (verbatim string: <code>@\"D:\\Projects\\App\"</code>) to avoid double backslashes. Essential string members (remember strings are <strong>immutable</strong>): <code>.Length</code>, <code>s[0]</code>, <code>.ToUpper()</code>, <code>.ToLower()</code>, <code>.Trim()</code>, <code>.Substring(start, len)</code>, <code>.IndexOf()</code>, <code>.Contains()</code>, <code>.Replace()</code>, and <code>.Split(',')</code>.",
                shortcut: "$\"Hello {name}, Payable: ₹{bill:F2}\"  |  Verbatim path: @\"D:\\Code\\App\"",
                imgSrc: "images/cs-11-strings.jpg"
            },
            {
                heading: "High-Performance Text Building with StringBuilder",
                text: "Because C# strings are <strong>immutable</strong>, joining strings inside a loop with <code>text += item;</code> allocates a brand-new string object on every iteration—wasting memory and slowing down large loops. Import <code>System.Text</code> and use <code>StringBuilder</code> (<code>sb.Append(...)</code>, <code>sb.AppendLine(...)</code>, <code>sb.ToString()</code>) to edit text in-place cleanly and fast!",
                shortcut: "var sb = new StringBuilder(); sb.Append(\"Hi \"); string s = sb.ToString();",
                imgSrc: "images/cs-12-stringbuilder.jpg"
            }
        ]
    },
    {
        id: "chapter4",
        title: "Chapter 4: Booleans, Conditions & Switch Expressions",
        topics: [
            {
                heading: "Booleans, if / else if / else & Ternary (? :)",
                text: "C# requires every <code>if</code> condition to evaluate strictly to a <code>bool</code> (<code>true</code> or <code>false</code>)—unlike C/C++, integers like <code>if (1)</code> are NOT allowed! Use <code>if</code>, <code>else if</code>, and <code>else</code> for branching ladders, or the short-hand ternary operator for simple two-way values: <code>string status = (marks &gt;= 35) ? \"Pass\" : \"Fail\";</code>.",
                shortcut: "string status = (marks >= 35) ? \"Pass\" : \"Fail\";",
                imgSrc: "images/cs-13-ifelse.jpg"
            },
            {
                heading: "C# switch Statement (Works on Strings Too!)",
                text: "Unlike C/C++, C#'s <code>switch</code> statement works seamlessly on <strong><code>string</code></strong> values as well as <code>int</code>, <code>char</code>, and <code>enum</code>! C# also prevents accidental fall-through bugs at compile time—every non-empty <code>case</code> MUST end with <code>break;</code> (or <code>return</code>), while stacked empty cases (<code>case \"Sat\": case \"Sun\":</code>) cleanly share one block.",
                shortcut: "switch (day) { case \"Sat\": case \"Sun\": ... break; default: ... break; }",
                imgSrc: "images/cs-14-switch.jpg"
            },
            {
                heading: "Modern C# Switch Expressions (C# 8+)",
                text: "Modern C# adds compact <strong>Switch Expressions</strong> that return a value directly with <code>=&gt;</code> arrows and even support relational patterns (<code>&gt;= 90</code>) with <code>_</code> as the default discard:<br><code>string grade = marks switch { &gt;= 90 =&gt; \"A+\", &gt;= 75 =&gt; \"A\", &gt;= 50 =&gt; \"B\", _ =&gt; \"F\" };</code>",
                shortcut: "string g = marks switch { >= 90 => \"A+\", >= 60 => \"A\", _ => \"F\" };",
                imgSrc: "images/cs-15-switch-expr.jpg"
            }
        ]
    },
    {
        id: "chapter5",
        title: "Chapter 5: Loops & Arrays",
        topics: [
            {
                heading: "while, do-while, for, foreach, break & continue",
                text: "• <strong><code>while</code> &amp; <code>do-while</code>:</strong> Repeat while a condition is true (<code>do-while</code> always runs at least once).<br>• <strong><code>for</code> Loop:</strong> Ideal when you need an index counter (<code>for (int i = 0; i &lt; n; i++)</code>).<br>• <strong><code>foreach</code> Loop:</strong> The cleanest, safest way to walk every item in an array, string, or collection without index-out-of-bounds bugs: <code>foreach (string city in cities)</code>.<br>• Use <code>break;</code> to exit a loop early and <code>continue;</code> to skip the current round.",
                shortcut: "foreach (var item in items) { Console.WriteLine(item); }",
                imgSrc: "images/cs-16-loops.jpg"
            },
            {
                heading: "1D Arrays, .Length, Array.Sort() & System.Linq",
                text: "C# arrays are fixed-size reference types created with square brackets on the type: <code>int[] marks = { 78, 92, 65, 88 };</code>. Check element count with <code>marks.Length</code>, sort in-place with <code>Array.Sort(marks)</code>, reverse with <code>Array.Reverse(marks)</code>, and unlock instant <code>marks.Max()</code>, <code>marks.Min()</code>, <code>marks.Sum()</code>, and <code>marks.Average()</code> via <code>using System.Linq;</code>!",
                shortcut: "int[] a = { 5, 2, 9 }; Array.Sort(a); int total = a.Sum();",
                imgSrc: "images/cs-17-arrays.jpg"
            },
            {
                heading: "Multidimensional (2D) & Jagged Arrays",
                text: "• <strong>Rectangular 2D Array (<code>int[,]</code>):</strong> Every row has the exact same number of columns: <code>int[,] grid = { { 1, 2, 3 }, { 4, 5, 6 } };</code>. Access cells with <code>grid[r, c]</code>, row count via <code>grid.GetLength(0)</code>, and column count via <code>grid.GetLength(1)</code>.<br>• <strong>Jagged Array (<code>int[][]</code>):</strong> An array of arrays where each row can have a different length.",
                shortcut: "int[,] grid = { { 1, 2 }, { 3, 4 } };  // Rows: grid.GetLength(0), Cols: grid.GetLength(1)",
                imgSrc: "images/cs-18-2d-arrays.jpg"
            }
        ]
    },
    {
        id: "chapter6",
        title: "Chapter 6: Methods, Parameters (ref/out), Overloading & Recursion",
        topics: [
            {
                heading: "Defining Methods, Default Parameters & Named Arguments",
                text: "C# methods follow <strong>PascalCase</strong> naming: <code>static double CalcBill(double amt, double gst = 0.18)</code>. You can supply default values for optional parameters, return values with <code>return</code> (or <code>void</code> for none), and pass arguments in any order using <strong>Named Arguments</strong>: <code>BookRoom(nights: 3, city: \"Puri\");</code> for crystal-clear calls.",
                shortcut: "static void Greet(string name = \"Student\") => Console.WriteLine($\"Hi {name}\");",
                imgSrc: "images/cs-19-methods.jpg"
            },
            {
                heading: "Passing by Reference: ref vs out Parameters",
                text: "By default, value types (like <code>int</code>) are passed by copy. C# provides two explicit reference modifiers (required on BOTH the method signature and the call site!):<br>• <strong><code>ref</code>:</strong> Two-way reference—the variable MUST be initialized <em>before</em> passing, and the method can read and modify it (e.g., <code>Swap(ref a, ref b)</code>).<br>• <strong><code>out</code>:</strong> Output parameter—the caller doesn't need to initialize it beforehand, and the method MUST assign it before returning (the exact pattern behind <code>int.TryParse(text, out int num)</code>!).",
                shortcut: "ref = must initialize before call | out = method must assign before returning",
                imgSrc: "images/cs-20-ref-out.jpg"
            },
            {
                heading: "Method Overloading, Variable Scope & Recursion",
                text: "• <strong>Method Overloading:</strong> Multiple methods can share one name as long as their parameter types or parameter counts differ (<code>Area(int s)</code> vs <code>Area(int l, int w)</code>).<br>• <strong>Scope:</strong> Block-scoped variables live only inside their enclosing <code>{ }</code>; class fields live across the object.<br>• <strong>Recursion:</strong> A method calling itself toward a stopping <strong>Base Case</strong> (e.g., <code>Factorial(n)</code>).",
                shortcut: "Overloading = same name, different parameters | Recursion MUST have a Base Case",
                imgSrc: "images/cs-21-overload-recursion.jpg"
            }
        ]
    },

    // =========================================================================
    // PART B: OOP, FILES, EXCEPTIONS, COLLECTIONS & MODERN .NET (CHAPTERS 7 - 12)
    // =========================================================================
    {
        id: "chapter7",
        title: "Chapter 7: Object-Oriented C# — Classes, Constructors & Properties",
        topics: [
            {
                heading: "Classes, Objects & Constructors",
                text: "A <strong>Class</strong> is a blueprint combining data (fields/properties) and actions (methods), while an <strong>Object</strong> is an instance created with <code>new</code> (e.g., <code>Student s = new Student(\"Aarav\", 88);</code>). A <strong>Constructor</strong> shares the class name, has no return type, and initializes fields automatically—or you can also use clean <strong>Object Initializer</strong> syntax: <code>new Student { Name = \"Aarav\", Marks = 88 }</code>.",
                shortcut: "var s = new Student(\"Aarav\", 88);  // Constructors have NO return type",
                imgSrc: "images/cs-22-oop-classes.jpg"
            },
            {
                heading: "Access Modifiers & C# Properties ({ get; set; })",
                text: "C# access modifiers control visibility: <code>public</code> (anywhere), <code>private</code> (inside same class—the <strong>default</strong> for class members!), <code>protected</code> (class + child classes), and <code>internal</code> (same project/assembly). Instead of writing verbose Java-style <code>getName()</code>/<code>setName()</code> methods, C# provides built-in <strong>Properties</strong>:<br>• <strong>Auto-Property:</strong> <code>public string Name { get; set; }</code><br>• <strong>Read-only outside class:</strong> <code>public decimal Balance { get; private set; }</code><br>• <strong>Validating Property:</strong> Custom <code>get</code>/<code>set</code> using the implicit <code>value</code> keyword!",
                shortcut: "public string Name { get; set; }  |  public decimal Balance { get; private set; }",
                imgSrc: "images/cs-23-properties.jpg"
            },
            {
                heading: "static Members, readonly & this Keyword",
                text: "• <strong><code>static</code>:</strong> Belongs to the class itself rather than individual objects (shared counter or helper like <code>Math.Sqrt()</code>).<br>• <strong><code>readonly</code>:</strong> Unlike <code>const</code> (fixed at compile time), a <code>readonly</code> field can be set once dynamically inside the constructor and locked forever afterward.<br>• <strong><code>this</code>:</strong> Refers to the current object instance to distinguish fields from constructor parameters.",
                shortcut: "const = compile-time fixed | readonly = set once in constructor, then locked",
                imgSrc: "images/cs-24-static-readonly.jpg"
            }
        ]
    },
    {
        id: "chapter8",
        title: "Chapter 8: Inheritance, Polymorphism, Interfaces & Enums",
        topics: [
            {
                heading: "Inheritance (:), base() & sealed Classes",
                text: "A derived class inherits from a single base class using a colon (<code>:</code>): <code>class Developer : Employee</code>. Use <code>: base(name)</code> on the child constructor to invoke the parent constructor cleanly. Mark a class with <strong><code>sealed</code></strong> (<code>sealed class FinalConfig</code>) if you want to prevent any other class from inheriting from it.",
                shortcut: "class Child : Parent { public Child(string n) : base(n) { } }",
                imgSrc: "images/cs-25-inheritance.jpg"
            },
            {
                heading: "Runtime Polymorphism: virtual & override",
                text: "Unlike Java (where methods are virtual by default), C# methods are <strong>non-virtual by default</strong> for performance and safety! To allow a child class to customize a parent method polymorphically, mark the parent method <strong><code>virtual</code></strong> and mark the child method <strong><code>override</code></strong>.",
                shortcut: "Parent: public virtual void Speak()  |  Child: public override void Speak()",
                imgSrc: "images/cs-26-polymorphism.jpg"
            },
            {
                heading: "Abstract Classes, Interfaces (I...) & Enums",
                text: "• <strong><code>abstract class</code>:</strong> Cannot be instantiated with <code>new</code>; mixes shared concrete methods with <code>abstract</code> methods child classes MUST implement.<br>• <strong><code>interface</code>:</strong> A pure capability contract (named with a leading <code>I</code>, like <code>IPayable</code>). A C# class can inherit only ONE base class, but implement <strong>multiple interfaces</strong> (<code>class SmartPhone : Device, ICallable, ICamera</code>)!<br>• <strong><code>enum</code>:</strong> Strongly typed named constants (<code>enum OrderStatus { Pending, Shipped, Delivered }</code>).",
                shortcut: "Single base class, MULTIPLE interfaces: class Order : Entity, IPayable, IPrintable",
                imgSrc: "images/cs-27-interfaces-enums.jpg"
            }
        ]
    },
    {
        id: "chapter9",
        title: "Chapter 9: Exception Handling & File I/O (System.IO)",
        topics: [
            {
                heading: "Exception Handling (try, catch, finally & throw)",
                text: "Handle runtime errors (like <code>DivideByZeroException</code>, <code>FormatException</code>, or <code>FileNotFoundException</code>) gracefully using <code>try { ... }</code>, specific <code>catch (FormatException ex)</code> blocks first (general <code>Exception</code> last), and guaranteed cleanup inside <code>finally { ... }</code>. Use <code>throw new ArgumentException(\"...\");</code> to enforce business rules cleanly.",
                shortcut: "try { ... } catch (FormatException ex) { ... } finally { ... }",
                imgSrc: "images/cs-28-exceptions.jpg"
            },
            {
                heading: "One-Line File I/O with System.IO.File",
                text: "The <code>System.IO.File</code> class makes everyday file reading and writing effortless—opening, reading/writing UTF-8 text, and closing the file automatically:<br>• <code>File.WriteAllText(\"notes.txt\", \"Hello\")</code> (creates or overwrites)<br>• <code>File.AppendAllText(\"notes.txt\", \"\\nLine 2\")</code> (adds safely to end)<br>• <code>File.ReadAllText(\"notes.txt\")</code> or <code>File.ReadAllLines(\"notes.txt\")</code><br>• <code>File.Exists(\"notes.txt\")</code> &amp; <code>File.Delete(\"notes.txt\")</code>.",
                shortcut: "File.WriteAllText(path, text); | File.AppendAllText(path, line); | File.ReadAllText(path);",
                imgSrc: "images/cs-29-file-io.jpg"
            },
            {
                heading: "Streaming Large Files Safely with 'using'",
                text: "For multi-megabyte logs or CSV files, stream line-by-line with <code>StreamReader</code> / <code>StreamWriter</code> wrapped in a <strong><code>using</code> declaration</strong> (<code>using var reader = new StreamReader(path);</code>). C# automatically invokes <code>Dispose()</code> to close the file handle at the end of the scope—even if an exception occurs!",
                shortcut: "using var reader = new StreamReader(\"big.csv\");  // Auto-disposed at scope exit!",
                imgSrc: "images/cs-30-using-streams.jpg"
            }
        ]
    },
    {
        id: "chapter10",
        title: "Chapter 10: Generic Collections (List, Dictionary, HashSet & Queue)",
        topics: [
            {
                heading: "List<T> — The Dynamic Resizable Array",
                text: "Inside <code>System.Collections.Generic</code>, <strong><code>List&lt;T&gt;</code></strong> is C#'s go-to collection whenever the item count can grow or shrink: <code>var courses = new List&lt;string&gt; { \"C#\", \"SQL\" };</code>. Essential operations: <code>.Add(x)</code>, <code>.Remove(x)</code>, <code>.Contains(x)</code>, <code>.Sort()</code>, and <code>.Count</code> (note: arrays use <code>.Length</code>, lists use <code>.Count</code>!).",
                shortcut: "var list = new List<int> { 10, 20 }; list.Add(30); int n = list.Count;",
                imgSrc: "images/cs-31-list.jpg"
            },
            {
                heading: "Dictionary<TKey, TValue> & Safe TryGetValue()",
                text: "A <strong><code>Dictionary&lt;TKey, TValue&gt;</code></strong> maps unique keys to values with average O(1) hash speed: <code>var fees = new Dictionary&lt;string, decimal&gt; { [\"C#\"] = 4500M };</code>. Instead of risking a <code>KeyNotFoundException</code> with <code>fees[\"Go\"]</code>, prefer <code>fees.TryGetValue(\"Go\", out decimal fee)</code>!",
                shortcut: "if (dict.TryGetValue(key, out var val)) { ... }  // Safe, fast O(1) lookup",
                imgSrc: "images/cs-32-dictionary.jpg"
            },
            {
                heading: "HashSet<T>, Stack<T> & Queue<T>",
                text: "• <strong><code>HashSet&lt;T&gt;</code>:</strong> Automatically stores strictly unique items with instant O(1) <code>.Contains()</code> and set operations (<code>UnionWith</code>, <code>IntersectWith</code>).<br>• <strong><code>Stack&lt;T&gt;</code> (LIFO):</strong> <code>Push()</code>, <code>Pop()</code>, <code>Peek()</code> (Undo history, call stacks).<br>• <strong><code>Queue&lt;T&gt;</code> (FIFO):</strong> <code>Enqueue()</code>, <code>Dequeue()</code>, <code>Peek()</code> (Print jobs, ticket queues).",
                shortcut: "HashSet<T> = unique | Stack<T> = LIFO (Push/Pop) | Queue<T> = FIFO (Enqueue/Dequeue)",
                imgSrc: "images/cs-33-hashset-stack-queue.jpg"
            }
        ]
    },
    {
        id: "chapter11",
        title: "Chapter 11: Generics, Delegates, Lambdas & LINQ",
        topics: [
            {
                heading: "Generics (<T>) for Type-Safe Reusable Code",
                text: "<strong>Generics</strong> let you write one class or method that works safely across ANY type without boxing or casting overhead: <code>public class Box&lt;T&gt; { public T Value { get; set; } }</code>. Generics power <code>List&lt;T&gt;</code>, <code>Dictionary&lt;K, V&gt;</code>, and <code>Task&lt;T&gt;</code> across the entire .NET ecosystem.",
                shortcut: "static void Swap<T>(ref T a, ref T b) { (a, b) = (b, a); }",
                imgSrc: "images/cs-34-generics.jpg"
            },
            {
                heading: "Delegates (Func / Action) & Lambda Expressions (=>)",
                text: "C# treats functions as first-class values via built-in generic delegates:<br>• <strong><code>Func&lt;int, int&gt; square = x =&gt; x * x;</code></strong> (returns a value—last type parameter is the return type).<br>• <strong><code>Action&lt;string&gt; log = msg =&gt; Console.WriteLine(msg);</code></strong> (returns <code>void</code>).<br>Lambda expressions (<code>param =&gt; expression</code>) keep callbacks concise and readable.",
                shortcut: "Func<int, int> square = x => x * x;  |  Action<string> print = s => Console.WriteLine(s);",
                imgSrc: "images/cs-35-lambdas.jpg"
            },
            {
                heading: "LINQ — SQL-Style Queries Right Inside C#!",
                text: "<strong>LINQ</strong> (Language Integrated Query, <code>using System.Linq;</code>) is C#'s crown jewel—letting you filter, transform, sort, and group any array, List, JSON, or SQL database with clean chainable methods:<br><code>var toppers = students.Where(s =&gt; s.Marks &gt;= 85).OrderByDescending(s =&gt; s.Marks).Select(s =&gt; s.Name).ToList();</code>",
                shortcut: "items.Where(x => ...).OrderByDescending(x => ...).Select(x => ...).ToList()",
                imgSrc: "images/cs-36-linq.jpg"
            }
        ]
    },
    {
        id: "chapter12",
        title: "Chapter 12: Modern C# — Null Safety, Records & Async/Await",
        topics: [
            {
                heading: "Nullable Types & Null Operators (?, ??, ?.)",
                text: "Modern C# eliminates the billion-dollar <code>NullReferenceException</code> bug with expressive null-safety operators:<br>• <strong>Nullable type:</strong> <code>string? nickname = null;</code> or <code>int? bonus = null;</code>.<br>• <strong>Null-Conditional (<code>?.</code>):</strong> <code>int? len = nickname?.Length;</code> safely returns <code>null</code> instead of crashing!<br>• <strong>Null-Coalescing (<code>??</code>):</strong> <code>string display = nickname ?? \"Guest\";</code> provides a clean fallback value.",
                shortcut: "string display = user?.Name ?? \"Guest\";  // Zero-crash null handling!",
                imgSrc: "images/cs-37-null-safety.jpg"
            },
            {
                heading: "Records (C# 9+) — Concise Immutable Data Models",
                text: "Creating DTOs or API models in modern C# takes just ONE line with <strong><code>record</code></strong>:<br><code>public record Student(string Name, int Roll, int Marks);</code><br>C# automatically generates the constructor, init-only properties, clean <code>ToString()</code>, <strong>value-based equality</strong> (<code>s1 == s2</code> compares data, not references!), and non-destructive copying via <code>with</code> (<code>var updated = s1 with { Marks = 95 };</code>)!",
                shortcut: "public record Product(string Name, decimal Price); | var p2 = p1 with { Price = 499M };",
                imgSrc: "images/cs-38-records.jpg"
            },
            {
                heading: "Asynchronous Programming with async & await",
                text: "When calling web APIs, reading databases, or waiting on timers, <strong><code>async</code> / <code>await</code></strong> frees the thread so your UI or ASP.NET server never freezes! Mark an async method returning <code>Task</code> or <code>Task&lt;T&gt;</code> and <code>await</code> asynchronous calls cleanly without callback hell.",
                shortcut: "static async Task<string> FetchDataAsync() { await Task.Delay(500); return \"OK\"; }",
                imgSrc: "images/cs-39-async-await.jpg"
            }
        ]
    },
    {
        id: "chapter13",
        title: "Chapter 13: Deep Mode (Interactive C# Coding Labs)",
        isDeepMode: true,
        topics: [
            {
                heading: "Interactive Step-by-Step C# & .NET Programming Course (8 Modules • 40 Labs)",
                text: "Hands-on modern C# (.NET) walkthroughs with console outputs, step-by-step dry runs, and coding challenges covering Console I/O, Variables/const/var/decimal, Type Casting & TryParse, Operators & Math, Strings/$ Interpolation/StringBuilder, if/else & Switch Expressions, while/do-while/for/foreach, 1D/2D Arrays, Methods (Default, Named, ref/out, Overloading, Recursion), OOP (Classes, Constructors, Properties, Inheritance, virtual/override, abstract/interface, enum), Exceptions, System.IO File Handling, List/Dictionary/HashSet, Generics, Lambdas, LINQ, Null-Safety (?. / ??), Records & async/await.",
                shortcut: "Console.WriteLine($\"...\"); | int.TryParse(s, out int n) | { get; set; } | .Where().Select()",
                imgSrc: "images/cs-01-intro.jpg"
            }
        ]
    }
];
