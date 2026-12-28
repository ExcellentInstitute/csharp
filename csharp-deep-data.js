// csharp-deep-data.js
// Excellent Institute - Interactive C# & .NET Deep Mode (8 Modules • 40 Labs)

const csharpDeepData = [
    // =========================================================================
    // MODULE 1: SETUP, SYNTAX, OUTPUT & INPUT (LESSONS 1 - 5)
    // =========================================================================
    {
        moduleTitle: "1. Setup, Syntax, Output & Input",
        track: "CORE",
        lessons: [
            {
                id: "cs_intro_hello",
                title: "How C# Runs (.NET CLR) & Your First Program",
                track: "CORE",
                intro: "<strong>C#</strong> compiles into Intermediate Language (IL), which the <strong>.NET CLR</strong> Just-In-Time (JIT) compiles into fast native machine code while managing memory automatically via Garbage Collection.",
                analogy: "Think of .NET as a universal power adapter: you write clean C# once, and the .NET runtime safely powers your app on Windows, macOS, Linux, cloud servers, or Unity games!",
                sections: [
                    {
                        heading: "Classic Program Structure (Program.cs)",
                        codeTitle: "Program.cs",
                        code: `using System;

namespace HelloApp
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("Hello, Excellent Institute!");
            Console.WriteLine("C# and .NET are ready!");
        }
    }
}`,
                        output: `Hello, Excellent Institute!
C# and .NET are ready!`,
                        dryRun: "• <code>using System;</code> imports core classes like <code>Console</code> and <code>Math</code>.<br>• <code>static void Main(string[] args)</code> is the traditional entry point.<br>• In <strong>C# 9+ (.NET 6+)</strong>, you can also write top-level statements directly (just the two <code>Console.WriteLine</code> lines in <code>Program.cs</code>) and the compiler wraps them in <code>Main</code> automatically!",
                        tip: "Create and run a new project from terminal anytime with <code>dotnet new console -n MyApp</code> followed by <code>dotnet run</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Import the System namespace and print 'Hello C#!' on its own line:",
                    template: `___0___ System;
Console.___1___("Hello C#!");`,
                    answers: ["using", "WriteLine"],
                    hint: "using imports namespaces; WriteLine prints with a newline (watch PascalCase!)."
                }
            },
            {
                id: "cs_syntax_statements",
                title: "Statements, Braces, Case-Sensitivity & Namespaces",
                track: "CORE",
                intro: "Every C# statement ends with a semicolon (<code>;</code>), blocks live inside curly braces (<code>{ }</code>), and every identifier is strictly <strong>case-sensitive</strong> (<code>Console</code> works; <code>console</code> causes a compile error!).",
                sections: [
                    {
                        heading: "Multiple Statements & Clean Block Structure",
                        codeTitle: "SyntaxDemo.cs",
                        code: `using System;

class SyntaxDemo
{
    static void Main()
    {
        string course = "C# Masterclass";
        string Course = "ASP.NET Core"; // Different variable (case-sensitive!)

        Console.WriteLine(course);
        Console.WriteLine(Course);
    }
}`,
                        output: `C# Masterclass
ASP.NET Core`,
                        dryRun: "Because C# is case-sensitive, <code>course</code> and <code>Course</code> are two distinct variables. By convention, C# uses <strong>camelCase</strong> for local variables and <strong>PascalCase</strong> for classes, namespaces, methods, and properties."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Why does writing 'console.writeline(\"Hi\");' fail to compile in C#?",
                    options: [
                        "Strings must use single quotes in C#",
                        "C# is case-sensitive — it must be Console.WriteLine(\"Hi\");",
                        "Semicolons are not allowed in C#",
                        "Console cannot print text"
                    ],
                    correctIndex: 1,
                    explanation: "C# is strictly case-sensitive: both Console and WriteLine require PascalCase spelling."
                }
            },
            {
                id: "cs_output_writeline",
                title: "Console.WriteLine() vs Console.Write() & Numbers",
                track: "CORE",
                intro: "<code>Console.WriteLine()</code> adds a line break after printing, whereas <code>Console.Write()</code> keeps the cursor on the exact same line. Numbers written without quotes are calculated live!",
                sections: [
                    {
                        heading: "Mixing Text, Math, Write & WriteLine",
                        codeTitle: "OutputDemo.cs",
                        code: `using System;

class OutputDemo
{
    static void Main()
    {
        Console.WriteLine("Sum of 15 and 25 = " + (15 + 25));
        Console.WriteLine(6 * 7);

        Console.Write("Loading");
        Console.Write("... ");
        Console.WriteLine("Done!");
    }
}`,
                        output: `Sum of 15 and 25 = 40
42
Loading... Done!`,
                        dryRun: "Notice the parentheses in <code>\"Sum = \" + (15 + 25)</code>: without parentheses, <code>\"Sum = \" + 15 + 25</code> joins strings left-to-right and prints <code>Sum = 1525</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Print 'Status: ' WITHOUT moving to a new line, then print 'OK' WITH a new line:",
                    template: `Console.___0___("Status: ");
Console.___1___("OK");`,
                    answers: ["Write", "WriteLine"],
                    hint: "Write stays on the same line; WriteLine moves to the next line."
                }
            },
            {
                id: "cs_comments_xml",
                title: "Comments (//, /* */) & XML Documentation (///)",
                track: "CORE",
                intro: "Comments explain <em>why</em> your code works and are completely ignored by the C# compiler. C# also supports triple-slash XML doc comments (<code>///</code>) for rich IDE tooltips.",
                sections: [
                    {
                        heading: "Single-Line, Multi-Line & XML Doc Comments",
                        codeTitle: "CommentsDemo.cs",
                        code: `using System;

class CommentsDemo
{
    /// <summary>Prints a formatted GST invoice total.</summary>
    static void Main()
    {
        // Base item cost in INR
        decimal price = 1000M;

        /* Multiply by 1.18 to include
           18% Goods and Services Tax */
        decimal finalBill = price * 1.18M;

        Console.WriteLine($"Payable: Rs. {finalBill:F2}");
    }
}`,
                        output: `Payable: Rs. 1180.00`,
                        dryRun: "In Visual Studio or VS Code, typing <code>///</code> right above any method automatically generates an XML <code>&lt;summary&gt;</code> template!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Turn the first line into a valid C# single-line comment:",
                    template: `___0___ Display welcome banner
Console.WriteLine("Namaste!");`,
                    answers: ["//"],
                    hint: "Two forward slashes."
                }
            },
            {
                id: "cs_user_input_tryparse",
                title: "Reading Input (Console.ReadLine) & Safe int.TryParse()",
                track: "CORE",
                intro: "<code>Console.ReadLine()</code> reads an entire line of text (including spaces!) and returns a nullable string (<code>string?</code>). Convert numeric inputs safely with <strong><code>int.TryParse()</code></strong> so bad user input never crashes your app!",
                sections: [
                    {
                        heading: "Crash-Proof Numeric Input with TryParse",
                        codeTitle: "InputDemo.cs",
                        code: `using System;

class InputDemo
{
    static void Main()
    {
        Console.Write("Enter full name: ");
        string name = Console.ReadLine() ?? "Student";

        Console.Write("Enter marks: ");
        string? raw = Console.ReadLine();

        if (int.TryParse(raw, out int marks))
        {
            Console.WriteLine($"{name} scored {marks + 5} (with 5 bonus marks)");
        }
        else
        {
            Console.WriteLine("Please enter a valid whole number!");
        }
    }
}`,
                        output: `Enter full name: Aarav Sharma
Enter marks: 82
Aarav Sharma scored 87 (with 5 bonus marks)`,
                        dryRun: "Unlike <code>Convert.ToInt32(\"abc\")</code> (which crashes with <code>FormatException</code>), <code>int.TryParse()</code> safely returns <code>false</code> when input isn't a valid number!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Safely parse string input into an int variable age without throwing an exception:",
                    template: `bool ok = int.___0___(input, ___1___ int age);`,
                    answers: ["TryParse", "out"],
                    hint: "Method is TryParse; output modifier keyword is out."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 2: VARIABLES, DATA TYPES, var & TYPE CASTING (LESSONS 6 - 10)
    // =========================================================================
    {
        moduleTitle: "2. Variables, Types, var & Casting",
        track: "CORE",
        lessons: [
            {
                id: "cs_variables_const",
                title: "Variables, Multiple Declaration, Identifiers & const",
                track: "CORE",
                intro: "C# is strongly typed: every variable holds one fixed type. Mark values that must never change with <strong><code>const</code></strong>—the compiler locks them at compile time.",
                sections: [
                    {
                        heading: "Declaring, Updating & Locking Values with const",
                        codeTitle: "VariablesDemo.cs",
                        code: `using System;

class VariablesDemo
{
    static void Main()
    {
        const double Pi = 3.14159;   // Cannot be changed later!
        int x = 10, y = 20, z = 30;  // Multiple variables of same type
        int a, b;
        a = b = 50;                  // Same value to multiple variables

        Console.WriteLine($"Sum = {x + y + z} | a = {a}, b = {b}");
        Console.WriteLine($"Circle Area (r=5) = {Pi * 5 * 5:F2}");
    }
}`,
                        output: `Sum = 60 | a = 50, b = 50
Circle Area (r=5) = 78.54`,
                        dryRun: "A <code>const</code> variable MUST be initialized on the exact line you declare it. Trying to assign <code>Pi = 3.14;</code> later causes a compile-time error."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Declare an unchangeable integer constant MaxAttempts set to 3:",
                    template: `___0___ int MaxAttempts = 3;`,
                    answers: ["const"],
                    hint: "5-letter keyword short for 'constant'."
                }
            },
            {
                id: "cs_numeric_decimal",
                title: "Numbers: int, long, float, double & decimal (Money!)",
                track: "CORE",
                intro: "One of C#'s best real-world features is the built-in <strong><code>decimal</code></strong> type—128-bit base-10 precision that eliminates binary floating-point rounding bugs like <code>0.1 + 0.2 = 0.30000000000000004</code>!",
                sections: [
                    {
                        heading: "Choosing the Right Numeric Type & Suffixes",
                        table: {
                            headers: ["Type", "Size", "Suffix", "Best Used For"],
                            rows: [
                                ["<code>int</code>", "4 bytes", "(none)", "Counters, ages, marks (up to ~2.1 billion)"],
                                ["<code>long</code>", "8 bytes", "<code>L</code>", "Huge whole numbers (up to ~9 × 10<sup>18</sup>)"],
                                ["<code>float</code>", "4 bytes", "<code>F</code>", "Unity 3D coordinates, graphics (~7 digits)"],
                                ["<code>double</code>", "8 bytes", "<code>D</code> (optional)", "General math & science (~15 digits)"],
                                ["<code>decimal</code>", "16 bytes", "<code>M</code>", "Rupees, GST, banking & invoices (28–29 exact digits!)"]
                            ]
                        },
                        codeTitle: "NumbersDemo.cs",
                        code: `using System;

class NumbersDemo
{
    static void Main()
    {
        long views = 2500000000L;
        float speed = 9.5F;
        double dSum = 0.1 + 0.2;
        decimal mSum = 0.1M + 0.2M;

        Console.WriteLine($"Views: {views} | Speed: {speed}");
        Console.WriteLine($"double  0.1 + 0.2 == 0.3 ? {dSum == 0.3}");
        Console.WriteLine($"decimal 0.1 + 0.2 == 0.3 ? {mSum == 0.3M}");
    }
}`,
                        output: `Views: 2500000000 | Speed: 9.5
double  0.1 + 0.2 == 0.3 ? False
decimal 0.1 + 0.2 == 0.3 ? True`,
                        dryRun: "Because binary <code>double</code> cannot store <code>0.1</code> and <code>0.2</code> with exact precision, <code>0.1 + 0.2 == 0.3</code> is <code>False</code>! Always use <code>decimal</code> (suffix <code>M</code>) for Indian currency, GST, and financial math!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which C# numeric type should you ALWAYS use for money, GST invoices, and banking calculations?",
                    options: ["float", "double", "decimal (with M suffix)", "long"],
                    correctIndex: 2,
                    explanation: "decimal stores exact base-10 values (28-29 digits) with zero binary floating-point rounding drift."
                }
            },
            {
                id: "cs_char_bool",
                title: "Characters (char) & Booleans (bool)",
                track: "CORE",
                intro: "<code>char</code> stores a single 16-bit Unicode character inside <strong>single quotes</strong> (<code>'A'</code>), while <code>bool</code> stores strictly <code>true</code> or <code>false</code> (printed as <code>True</code>/<code>False</code>).",
                sections: [
                    {
                        heading: "Inspecting Character Codes & Boolean Flags",
                        codeTitle: "CharBoolDemo.cs",
                        code: `using System;

class CharBoolDemo
{
    static void Main()
    {
        char grade = 'A';
        bool isVerified = true;

        Console.WriteLine($"Grade: {grade} (Unicode: {(int)grade})");
        Console.WriteLine($"Verified: {isVerified}");
        Console.WriteLine($"Is '7' a digit? {char.IsDigit('7')}");
    }
}`,
                        output: `Grade: A (Unicode: 65)
Verified: True
Is '7' a digit? True`,
                        dryRun: "Single quotes (<code>'A'</code>) always create a <code>char</code>; double quotes (<code>\"A\"</code>) always create a <code>string</code>. Helper methods like <code>char.IsDigit()</code> and <code>char.IsLetter()</code> make validation clean!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Declare a char variable section set to 'B' and a bool variable isOpen set to false:",
                    template: `___0___ section = 'B';
___1___ isOpen = false;`,
                    answers: ["char", "bool"],
                    hint: "4-letter keyword for single character; 4-letter keyword for true/false."
                }
            },
            {
                id: "cs_var_keyword",
                title: "Implicit Type Inference with the var Keyword",
                track: "CORE",
                intro: "The <strong><code>var</code></strong> keyword tells the C# compiler to infer a local variable's exact static type automatically from the right-hand value—reducing repetition without losing type safety!",
                sections: [
                    {
                        heading: "How var Works Under the Hood",
                        codeTitle: "VarDemo.cs",
                        code: `using System;

class VarDemo
{
    static void Main()
    {
        var roll = 14;              // Compiled as int
        var price = 499.50M;        // Compiled as decimal
        var city = "Bhubaneswar";   // Compiled as string

        Console.WriteLine($"{roll.GetType().Name}, {price.GetType().Name}, {city.GetType().Name}");
    }
}`,
                        output: `Int32, Decimal, String`,
                        dryRun: "<code>var</code> is NOT dynamic typing like JavaScript! Once <code>roll</code> is inferred as <code>Int32</code>, trying to assign <code>roll = \"fourteen\";</code> is a compile error, and <code>var x;</code> without a value is illegal."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which statement is TRUE about 'var count = 10;' in C#?",
                    options: [
                        "count can later be reassigned to \"ten\"",
                        "The compiler permanently sets count's type to int (System.Int32) at compile time",
                        "var works without assigning an initial value",
                        "var is slower than writing int"
                    ],
                    correctIndex: 1,
                    explanation: "var performs compile-time static type inference with zero runtime overhead."
                }
            },
            {
                id: "cs_type_casting",
                title: "Implicit Casting, Explicit Casting & Convert Methods",
                track: "CORE",
                intro: "Converting a smaller type to a larger type (<code>int → double</code>) is automatic (<strong>implicit</strong>). Converting a larger/decimal type to a smaller one requires an <strong>explicit cast</strong> or a <code>Convert</code> helper.",
                sections: [
                    {
                        heading: "Explicit (int) Truncation vs Convert.ToInt32 Rounding",
                        codeTitle: "CastingDemo.cs",
                        code: `using System;

class CastingDemo
{
    static void Main()
    {
        int total = 7, count = 2;
        Console.WriteLine($"Int div   : {total / count}");          // 3
        Console.WriteLine($"Exact div : {(double)total / count}");  // 3.5

        double score = 9.7;
        Console.WriteLine($"(int)9.7            : {(int)score}");           // Truncates -> 9
        Console.WriteLine($"Convert.ToInt32(9.7): {Convert.ToInt32(score)}"); // Rounds -> 10
    }
}`,
                        output: `Int div   : 3
Exact div : 3.5
(int)9.7            : 9
Convert.ToInt32(9.7): 10`,
                        dryRun: "Notice the critical difference: <code>(int)9.7</code> simply drops the decimal (<code>9</code>), whereas <code>Convert.ToInt32(9.7)</code> rounds to the nearest integer (<code>10</code>)!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Explicitly cast total to double so total / count calculates 3.5 instead of 3:",
                    template: `double avg = (___0___)total / count;`,
                    answers: ["double"],
                    hint: "Place the 6-letter decimal type inside parentheses."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 3: OPERATORS, MATH, STRINGS & STRINGBUILDER (LESSONS 11 - 15)
    // =========================================================================
    {
        moduleTitle: "3. Operators, Math & Strings",
        track: "CORE",
        lessons: [
            {
                id: "cs_operators_arith",
                title: "Arithmetic, Assignment, Modulus (%) & ++x vs x++",
                track: "CORE",
                intro: "Understand integer division, remainder (<code>%</code>), compound assignment (<code>+=</code>), and the difference between pre-increment (<code>++x</code>) and post-increment (<code>x++</code>).",
                sections: [
                    {
                        heading: "Modulus & Increment Behavior",
                        codeTitle: "ArithmeticDemo.cs",
                        code: `using System;

class ArithmeticDemo
{
    static void Main()
    {
        int a = 17, b = 5;
        Console.WriteLine($"17 / 5 = {a / b}, 17 % 5 = {a % b}");

        int x = 5;
        int post = x++;   // post gets 5, then x becomes 6
        int y = 5;
        int pre = ++y;    // y becomes 6 first, then pre gets 6

        Console.WriteLine($"post={post}, x={x} | pre={pre}, y={y}");
    }
}`,
                        output: `17 / 5 = 3, 17 % 5 = 2
post=5, x=6 | pre=6, y=6`,
                        dryRun: "<code>n % 2 == 0</code> is the classic way to check if a number is even, and <code>n % 10</code> extracts the last digit of any positive integer!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Check if integer num is even using the modulus operator:",
                    template: `bool isEven = (num ___0___ 2 == 0);`,
                    answers: ["%"],
                    hint: "The remainder / percent operator."
                }
            },
            {
                id: "cs_operators_logic",
                title: "Comparison, Logical Operators (&&, ||, !) & Precedence",
                track: "CORE",
                intro: "Combine conditions with <code>&amp;&amp;</code> (AND), <code>||</code> (OR), and <code>!</code> (NOT). Both <code>&amp;&amp;</code> and <code>||</code> use <strong>short-circuit evaluation</strong>—stopping as soon as the final truth value is known!",
                sections: [
                    {
                        heading: "Short-Circuit Guard & Precedence",
                        codeTitle: "LogicDemo.cs",
                        code: `using System;

class LogicDemo
{
    static void Main()
    {
        int age = 21;
        bool hasPass = true;
        bool allowed = (age >= 18 && age <= 60) && hasPass;

        Console.WriteLine($"Allowed: {allowed}");
        Console.WriteLine($"10 + 5 * 2   = {10 + 5 * 2}");
        Console.WriteLine($"(10 + 5) * 2 = {(10 + 5) * 2}");
    }
}`,
                        output: `Allowed: True
10 + 5 * 2   = 20
(10 + 5) * 2 = 30`,
                        dryRun: "Short-circuit safety example: in <code>if (count != 0 &amp;&amp; total / count &gt; 50)</code>, if <code>count</code> is <code>0</code>, C# skips the right side completely so division by zero never happens!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Write a condition that is true if isAdmin is true OR level >= 5:",
                    template: `bool canEdit = isAdmin ___0___ level >= 5;`,
                    answers: ["||"],
                    hint: "Logical OR uses two vertical pipe characters."
                }
            },
            {
                id: "cs_math_class",
                title: "C# Math Class (Sqrt, Pow, Round, Max & Min)",
                track: "CORE",
                intro: "The built-in <code>System.Math</code> class gives you instant access to square roots, exponents, rounding, absolute values, and min/max comparisons.",
                sections: [
                    {
                        heading: "Everyday Math Helpers",
                        codeTitle: "MathDemo.cs",
                        code: `using System;

class MathDemo
{
    static void Main()
    {
        Console.WriteLine($"Max(18, 42)   = {Math.Max(18, 42)}");
        Console.WriteLine($"Sqrt(64)      = {Math.Sqrt(64)}");
        Console.WriteLine($"Pow(2, 5)     = {Math.Pow(2, 5)}");
        Console.WriteLine($"Abs(-9.5)     = {Math.Abs(-9.5)}");
        Console.WriteLine($"Round(4.567,2)= {Math.Round(4.567, 2)}");
    }
}`,
                        output: `Max(18, 42)   = 42
Sqrt(64)      = 8
Pow(2, 5)     = 32
Abs(-9.5)     = 9.5
Round(4.567,2)= 4.57`,
                        dryRun: "Note: <code>Math.Round(2.5)</code> uses banker's rounding (rounds to nearest even -> <code>2</code>). For standard school rounding ('half away from zero'), pass <code>MidpointRounding.AwayFromZero</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Compute 3 raised to the power 4 using C#'s Math class:",
                    template: `double result = Math.___0___(3, 4);`,
                    answers: ["Pow"],
                    hint: "3-letter PascalCase method short for 'Power'."
                }
            },
            {
                id: "cs_strings_interpolation",
                title: "Strings, $ Interpolation, Verbatim @ & Methods",
                track: "CORE",
                intro: "C# makes string handling a joy with <strong><code>$</code> String Interpolation</strong>, <strong><code>@</code> Verbatim Strings</strong> for file paths, and rich built-in methods.",
                sections: [
                    {
                        heading: "Cleaning, Slicing & Formatting Text",
                        codeTitle: "StringsDemo.cs",
                        code: `using System;

class StringsDemo
{
    static void Main()
    {
        string raw = "   excellent institute   ";
        string clean = raw.Trim().ToUpper();
        string path = @"D:\Projects\CSharpApp";

        Console.WriteLine($"Clean  : {clean} (Len: {clean.Length})");
        Console.WriteLine($"Substr : {clean.Substring(0, 9)}");
        Console.WriteLine($"Has INS: {clean.Contains("INSTITUTE")}");
        Console.WriteLine($"Path   : {path}");
    }
}`,
                        output: `Clean  : EXCELLENT INSTITUTE (Len: 19)
Substr : EXCELLENT
Has INS: True
Path   : D:\Projects\CSharpApp`,
                        dryRun: "• <code>.Trim()</code> removes leading/trailing spaces without altering <code>raw</code> (strings are immutable!).<br>• <code>@\"...\"</code> treats backslashes literally—no need to type <code>\\\\</code> everywhere in Windows file paths!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Use C# string interpolation to print 'Hello, Priya!' cleanly:",
                    template: `string name = "Priya";
Console.WriteLine(___0___"Hello, {___1___}!");`,
                    answers: ["$", "name"],
                    hint: "Dollar sign ($) goes right before the opening quote."
                }
            },
            {
                id: "cs_stringbuilder",
                title: "Fast Mutable Text Building with StringBuilder",
                track: "CORE",
                intro: "Because C# <code>string</code> is immutable, using <code>s += ...</code> inside a loop creates hundreds of throwaway string copies in memory. Use <strong><code>StringBuilder</code></strong> (from <code>System.Text</code>) whenever assembling text in a loop!",
                sections: [
                    {
                        heading: "Building a Comma-Separated Output Efficiently",
                        codeTitle: "StringBuilderDemo.cs",
                        code: `using System;
using System.Text;

class StringBuilderDemo
{
    static void Main()
    {
        var sb = new StringBuilder();
        for (int i = 1; i <= 5; i++)
        {
            sb.Append(i * 10);
            if (i < 5) sb.Append(", ");
        }

        string result = sb.ToString();
        Console.WriteLine("Series: " + result);
    }
}`,
                        output: `Series: 10, 20, 30, 40, 50`,
                        dryRun: "<code>StringBuilder</code> modifies an internal character buffer in-place, then produces the final <code>string</code> once at the end via <code>.ToString()</code>—making large loops dramatically faster!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Append \"C#\" to StringBuilder sb and convert it to a final string:",
                    template: `sb.___0___("C#");
string finalStr = sb.___1___();`,
                    answers: ["Append", "ToString"],
                    hint: "PascalCase methods: Append and ToString."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 4: BOOLEANS, DECISIONS & LOOPS (LESSONS 16 - 20)
    // =========================================================================
    {
        moduleTitle: "4. Decisions & Loops",
        track: "CORE",
        lessons: [
            {
                id: "cs_if_else_ternary",
                title: "if, else if, else & Short-Hand Ternary (? :)",
                track: "CORE",
                intro: "Every C# <code>if</code> condition must be a true <code>bool</code> expression. Use <code>if / else if / else</code> for multi-tier checks and <code>? :</code> for concise one-line decisions.",
                sections: [
                    {
                        heading: "Grading Ladder + Ternary Status",
                        codeTitle: "GradeDemo.cs",
                        code: `using System;

class GradeDemo
{
    static void Main()
    {
        int marks = 84;
        string grade;

        if (marks >= 90)
            grade = "A+";
        else if (marks >= 75)
            grade = "A";
        else if (marks >= 50)
            grade = "B";
        else
            grade = "F";

        string status = (marks >= 35) ? "PASS" : "FAIL";
        Console.WriteLine($"Marks: {marks} -> Grade {grade} ({status})");
    }
}`,
                        output: `Marks: 84 -> Grade A (PASS)`,
                        dryRun: "C# evaluates top-to-bottom and runs ONLY the first true branch (<code>marks >= 75</code>), then skips all remaining <code>else if</code> and <code>else</code> blocks."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Use the ternary operator to return \"Adult\" if age >= 18 else \"Minor\":",
                    template: `string tag = (age >= 18) ___0___ "Adult" ___1___ "Minor";`,
                    answers: ["?", ":"],
                    hint: "condition ? valueIfTrue : valueIfFalse."
                }
            },
            {
                id: "cs_switch_expressions",
                title: "switch Statements & Modern Switch Expressions (C# 8+)",
                track: "CORE",
                intro: "C# <code>switch</code> works on numbers, chars, enums, AND <strong>strings</strong>—with zero accidental fall-through bugs. Modern C# also offers ultra-clean <strong>Switch Expressions</strong>!",
                sections: [
                    {
                        heading: "Classic String switch + Modern Relational Switch Expression",
                        codeTitle: "SwitchDemo.cs",
                        code: `using System;

class SwitchDemo
{
    static void Main()
    {
        string day = "Sun";
        switch (day)
        {
            case "Sat":
            case "Sun":
                Console.WriteLine("Weekend Practice!");
                break;
            default:
                Console.WriteLine("Regular Class Day");
                break;
        }

        // Modern C# Switch Expression with relational patterns!
        int score = 92;
        string grade = score switch
        {
            >= 90 => "A+",
            >= 75 => "A",
            >= 50 => "B",
            _ => "F"
        };
        Console.WriteLine($"Score {score} => Grade {grade}");
    }
}`,
                        output: `Weekend Practice!
Score 92 => Grade A+`,
                        dryRun: "Inside a switch expression, <code>_</code> is the default catch-all discard pattern, and each arm ends with a comma instead of <code>break;</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Write the default catch-all discard pattern inside a C# switch expression:",
                    template: `string label = code switch
{
    200 => "OK",
    404 => "Not Found",
    ___0___ => "Other"
};`,
                    answers: ["_"],
                    hint: "A single underscore discard."
                }
            },
            {
                id: "cs_while_dowhile",
                title: "while & do-while Loops",
                track: "CORE",
                intro: "Use <code>while</code> when you want to check the condition <em>before</em> entering (0 or more runs), and <code>do-while</code> when the body MUST execute <strong>at least once</strong>.",
                sections: [
                    {
                        heading: "Countdown (while) vs Guaranteed 1-Run (do-while)",
                        codeTitle: "WhileDemo.cs",
                        code: `using System;

class WhileDemo
{
    static void Main()
    {
        int c = 3;
        while (c > 0)
        {
            Console.Write(c + " ");
            c--;
        }
        Console.WriteLine("Go!");

        int tries = 0;
        do
        {
            tries++;
            Console.WriteLine($"Attempt #{tries}");
        } while (tries < 1);
    }
}`,
                        output: `3 2 1 Go!
Attempt #1`,
                        dryRun: "Even though <code>tries &lt; 1</code> is already <code>false</code> after the first run, <code>do-while</code> executes its body once before checking—don't forget the trailing semicolon after <code>while (...);</code>!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What is the minimum number of times a C# do-while loop body executes?",
                    options: ["0 times", "1 time", "2 times", "Infinite times"],
                    correctIndex: 1,
                    explanation: "do-while checks its condition at the bottom, guaranteeing the loop body runs at least once."
                }
            },
            {
                id: "cs_for_nested",
                title: "for Loops & Nested Pattern Loops",
                track: "CORE",
                intro: "Use <code>for</code> whenever you know how many times to repeat or need an index counter. Nest one <code>for</code> inside another to build tables, grids, and star patterns.",
                sections: [
                    {
                        heading: "Summing Numbers + Right-Triangle Star Pattern",
                        codeTitle: "ForDemo.cs",
                        code: `using System;

class ForDemo
{
    static void Main()
    {
        int sum = 0;
        for (int i = 1; i <= 5; i++)
        {
            sum += i;
        }
        Console.WriteLine($"Sum 1..5 = {sum}");

        for (int row = 1; row <= 3; row++)
        {
            for (int col = 1; col <= row; col++)
            {
                Console.Write("* ");
            }
            Console.WriteLine();
        }
    }
}`,
                        output: `Sum 1..5 = 15
* 
* * 
* * * `,
                        dryRun: "For each outer <code>row</code> (1, 2, 3), the inner loop prints <code>row</code> stars on the same line using <code>Console.Write</code>, then <code>Console.WriteLine()</code> moves to the next row."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Loop even numbers 2, 4, 6, 8, 10 using a C# for loop:",
                    template: `for (int i = 2; i <= 10; i ___0___ 2)
{
    Console.WriteLine(i);
}`,
                    answers: ["+="],
                    hint: "Compound addition assignment operator."
                }
            },
            {
                id: "cs_foreach_break_continue",
                title: "foreach Loops, break & continue",
                track: "CORE",
                intro: "<strong><code>foreach</code></strong> is C#'s cleanest loop for reading every element in an array, string, or collection—zero off-by-one errors! Pair any loop with <code>break</code> (exit) and <code>continue</code> (skip round).",
                sections: [
                    {
                        heading: "Iterating with foreach, continue & break",
                        codeTitle: "ForeachDemo.cs",
                        code: `using System;

class ForeachDemo
{
    static void Main()
    {
        int[] values = { 10, -4, 25, 0, 40 };

        foreach (int v in values)
        {
            if (v < 0) continue;   // Skip negative value
            if (v == 0) break;     // Stop completely at sentinel 0
            Console.Write(v + " ");
        }
        Console.WriteLine();
    }
}`,
                        output: `10 25 `,
                        dryRun: "<code>foreach</code> pulls each item into read-only loop variable <code>v</code>. It skips <code>-4</code> via <code>continue</code> and exits at <code>0</code> via <code>break</code> so <code>40</code> is never printed."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Loop through every string name in array students using foreach:",
                    template: `___0___ (string name ___1___ students)
{
    Console.WriteLine(name);
}`,
                    answers: ["foreach", "in"],
                    hint: "C# loop keyword is foreach (one word), paired with in."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 5: ARRAYS & METHODS (LESSONS 21 - 25)
    // =========================================================================
    {
        moduleTitle: "5. Arrays & Methods",
        track: "METHODS_ARR",
        lessons: [
            {
                id: "cs_arrays_sort",
                title: "1D Arrays, .Length, Array.Sort() & System.Linq Stats",
                track: "METHODS_ARR",
                intro: "C# arrays are fixed-size reference types that know their own <code>.Length</code>. Pair them with <code>Array.Sort()</code> and <code>using System.Linq;</code> for instant <code>.Max()</code>, <code>.Min()</code>, <code>.Sum()</code>, and <code>.Average()</code>!",
                sections: [
                    {
                        heading: "Sorting & Summarizing Student Marks",
                        codeTitle: "ArraysDemo.cs",
                        code: `using System;
using System.Linq;

class ArraysDemo
{
    static void Main()
    {
        int[] marks = { 78, 92, 65, 88, 82 };
        Array.Sort(marks);

        Console.WriteLine("Sorted : " + string.Join(", ", marks));
        Console.WriteLine($"Count  : {marks.Length}");
        Console.WriteLine($"Highest: {marks.Max()} | Avg: {marks.Average():F1}");
    }
}`,
                        output: `Sorted : 65, 78, 82, 88, 92
Count  : 5
Highest: 92 | Avg: 81.0`,
                        dryRun: "Notice the clean <code>string.Join(\", \", marks)</code> helper—it formats an entire array into a readable comma-separated string in one call without writing a loop!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Sort array scores in ascending order and read its element count:",
                    template: `Array.___0___(scores);
int count = scores.___1___;`,
                    answers: ["Sort", "Length"],
                    hint: "PascalCase static method Array.Sort() and property .Length."
                }
            },
            {
                id: "cs_2d_jagged_arrays",
                title: "Multidimensional (2D [,]) & Jagged ([][]) Arrays",
                track: "METHODS_ARR",
                intro: "C# supports both rectangular <strong>2D arrays</strong> (<code>int[,]</code> — fixed rows × columns) and flexible <strong>Jagged arrays</strong> (<code>int[][]</code> — where each row can have a different length).",
                sections: [
                    {
                        heading: "Traversing a 2×3 Grid with GetLength(0) & GetLength(1)",
                        codeTitle: "MatrixDemo.cs",
                        code: `using System;

class MatrixDemo
{
    static void Main()
    {
        int[,] grid = {
            { 1, 2, 3 },
            { 4, 5, 6 }
        };

        for (int r = 0; r < grid.GetLength(0); r++)
        {
            int rowSum = 0;
            for (int c = 0; c < grid.GetLength(1); c++)
            {
                rowSum += grid[r, c];
            }
            Console.WriteLine($"Row {r} sum = {rowSum}");
        }
    }
}`,
                        output: `Row 0 sum = 6
Row 1 sum = 15`,
                        dryRun: "For a 2D array <code>int[,]</code>, <code>grid.Length</code> returns total cells (<code>6</code>), whereas <code>grid.GetLength(0)</code> returns row count (<code>2</code>) and <code>grid.GetLength(1)</code> returns column count (<code>3</code>)!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "In C#, how do you access row 1, column 2 of a rectangular 2D array declared as 'int[,] grid;'?",
                    options: ["grid[1][2]", "grid[1, 2]", "grid(1, 2)", "grid.At(1, 2)"],
                    correctIndex: 1,
                    explanation: "Rectangular 2D arrays (int[,]) use comma-separated indices: grid[row, col]."
                }
            },
            {
                id: "cs_methods_named",
                title: "Methods, Default Parameters & Named Arguments",
                track: "METHODS_ARR",
                intro: "C# methods use <strong>PascalCase</strong> names and support both optional default values and <strong>Named Arguments</strong> so callers can pass parameters by name in any order!",
                sections: [
                    {
                        heading: "Default Values, Named Calls & Expression-Bodied Methods",
                        codeTitle: "MethodsDemo.cs",
                        code: `using System;

class MethodsDemo
{
    static decimal CalcBill(decimal amount, decimal gstRate = 0.18M)
        => amount * (1 + gstRate);   // Clean expression-bodied method!

    static void BookTrip(string city, int nights)
    {
        Console.WriteLine($"Booked {nights} nights in {city}");
    }

    static void Main()
    {
        Console.WriteLine($"Default 18% GST: Rs. {CalcBill(1000M):F2}");
        Console.WriteLine($"Custom   5% GST: Rs. {CalcBill(1000M, 0.05M):F2}");
        BookTrip(nights: 3, city: "Puri");  // Named arguments in any order!
    }
}`,
                        output: `Default 18% GST: Rs. 1180.00
Custom   5% GST: Rs. 1050.00
Booked 3 nights in Puri`,
                        dryRun: "Default parameters must always appear at the end of the parameter list. Named arguments (<code>nights: 3, city: \"Puri\"</code>) make calls self-documenting!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Call SendMail(string to, string subject) using named arguments with subject first:",
                    template: `SendMail(___0___: "Welcome", ___1___: "student@excellent.in");`,
                    answers: ["subject", "to"],
                    hint: "Use exact parameter names followed by colons."
                }
            },
            {
                id: "cs_ref_out_params",
                title: "Passing by Reference: ref vs out Parameters",
                track: "METHODS_ARR",
                intro: "Value types (<code>int</code>, <code>double</code>, <code>struct</code>) are copied by default. C# gives you two crystal-clear modifiers when a method must update caller variables directly: <strong><code>ref</code></strong> and <strong><code>out</code></strong>.",
                sections: [
                    {
                        heading: "Swapping with ref & Returning Multiple Results with out",
                        codeTitle: "RefOutDemo.cs",
                        code: `using System;

class RefOutDemo
{
    static void Swap(ref int a, ref int b)
    {
        int temp = a;
        a = b;
        b = temp;
    }

    static void Divide(int x, int y, out int quotient, out int remainder)
    {
        quotient = x / y;    // MUST assign all out params before returning!
        remainder = x % y;
    }

    static void Main()
    {
        int m = 10, n = 25;
        Swap(ref m, ref n);
        Console.WriteLine($"After Swap: m = {m}, n = {n}");

        Divide(17, 5, out int q, out int r);
        Console.WriteLine($"17 / 5 -> Quotient = {q}, Remainder = {r}");
    }
}`,
                        output: `After Swap: m = 25, n = 10
17 / 5 -> Quotient = 3, Remainder = 2`,
                        dryRun: "• <strong><code>ref</code>:</strong> Variable MUST be initialized before the call; method may read and update it.<br>• <strong><code>out</code>:</strong> Variable can be declared inline at the call site (<code>out int q</code>); method MUST assign it before returning!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What is the key difference between 'ref' and 'out' parameters in C#?",
                    options: [
                        "ref works only on strings; out works only on ints",
                        "ref requires initialization before the call; out does not, but MUST be assigned inside the method",
                        "out is slower than ref",
                        "They are identical aliases"
                    ],
                    correctIndex: 1,
                    explanation: "ref passes an already-initialized variable in and out; out is strictly for sending assigned output values back from the method."
                }
            },
            {
                id: "cs_overload_recursion",
                title: "Method Overloading, Scope & Recursion",
                track: "METHODS_ARR",
                intro: "<strong>Method Overloading</strong> reuses one intuitive name across different parameter signatures, while <strong>Recursion</strong> breaks problems down step-by-step toward a stopping <strong>Base Case</strong>.",
                sections: [
                    {
                        heading: "Overloaded Area() + Recursive Factorial()",
                        codeTitle: "OverloadRecursion.cs",
                        code: `using System;

class OverloadRecursion
{
    static int Area(int side) => side * side;
    static int Area(int length, int width) => length * width;

    static long Factorial(int n)
    {
        if (n <= 1) return 1;        // ✅ Base Case
        return n * Factorial(n - 1);
    }

    static void Main()
    {
        Console.WriteLine($"Square Area    : {Area(6)}");
        Console.WriteLine($"Rectangle Area : {Area(6, 4)}");
        Console.WriteLine($"5!             : {Factorial(5)}");
    }
}`,
                        output: `Square Area    : 36
Rectangle Area : 24
5!             : 120`,
                        dryRun: "Missing a Base Case in C# throws a <code>StackOverflowException</code>. Notice two methods cannot be overloaded by changing ONLY their return type—their parameter list must differ!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Complete the recursive SumTo(n) base case so it stops at 0:",
                    template: `static int SumTo(int n)
{
    if (n <= ___0___) return 0;
    return n + SumTo(n - ___1___);
}`,
                    answers: ["0", "1"],
                    hint: "Stop at 0; step down by 1."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 6: OBJECT-ORIENTED C# — CLASSES, PROPERTIES & POLYMORPHISM (26 - 30)
    // =========================================================================
    {
        moduleTitle: "6. Object-Oriented C# (OOP)",
        track: "OOP_FILES",
        lessons: [
            {
                id: "cs_oop_classes_ctors",
                title: "Classes, Objects, Constructors & Object Initializers",
                track: "OOP_FILES",
                intro: "A <strong>Class</strong> is a blueprint for creating objects with <code>new</code>. Constructors initialize required state automatically, while C# also supports clean <strong>Object Initializer</strong> syntax.",
                sections: [
                    {
                        heading: "Defining a Student Class & Creating Objects",
                        codeTitle: "StudentClass.cs",
                        code: `using System;

class Student
{
    public string Name;
    public int Marks;

    public Student(string name, int marks)
    {
        Name = name;
        Marks = marks;
    }

    public string GetReport()
        => $"{Name}: {Marks} ({(Marks >= 35 ? "Pass" : "Fail")})";
}

class Program
{
    static void Main()
    {
        var s1 = new Student("Aarav", 88);
        var s2 = new Student("Riya", 94);
        Console.WriteLine(s1.GetReport());
        Console.WriteLine(s2.GetReport());
    }
}`,
                        output: `Aarav: 88 (Pass)
Riya: 94 (Pass)`,
                        dryRun: "If you write no constructor, C# provides a free parameterless default constructor. The instant you add your own parameterized constructor, C# stops generating the default one automatically unless you write it yourself!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Create a new Student object named s using the new keyword:",
                    template: `Student s = ___0___ Student("Sneha", 91);`,
                    answers: ["new"],
                    hint: "3-letter keyword that allocates an object instance."
                }
            },
            {
                id: "cs_properties_encap",
                title: "Encapsulation, Access Modifiers & Properties ({ get; set; })",
                track: "OOP_FILES",
                intro: "<strong>C# Properties</strong> give you the clean syntax of a field (<code>acc.Balance</code>) with the full validation safety of getter/setter methods—making C# OOP dramatically cleaner!",
                sections: [
                    {
                        heading: "Auto-Properties & Validating Setter with 'value'",
                        codeTitle: "PropertiesDemo.cs",
                        code: `using System;

class BankAccount
{
    public string Owner { get; set; }           // Auto-property
    public decimal Balance { get; private set; } // Public read, private write!

    public BankAccount(string owner, decimal initial)
    {
        Owner = owner;
        Balance = initial >= 0 ? initial : 0M;
    }

    public void Deposit(decimal amount)
    {
        if (amount <= 0)
        {
            Console.WriteLine("Rejected: deposit must be positive!");
            return;
        }
        Balance += amount;
    }
}

class Program
{
    static void Main()
    {
        var acc = new BankAccount("Priya", 1000M);
        acc.Deposit(-200M);
        acc.Deposit(1500M);
        Console.WriteLine($"{acc.Owner}'s Balance: Rs. {acc.Balance:F2}");
    }
}`,
                        output: `Rejected: deposit must be positive!
Priya's Balance: Rs. 2500.00`,
                        dryRun: "Because <code>Balance</code> has <code>private set;</code>, outside code can READ <code>acc.Balance</code> freely, while trying to write <code>acc.Balance = -500M;</code> is rejected by the compiler!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Declare an auto-implemented string property Title that can be read and written publicly:",
                    template: `public string Title { ___0___; ___1___; }`,
                    answers: ["get", "set"],
                    hint: "get reads the property; set writes the property."
                }
            },
            {
                id: "cs_inheritance_base",
                title: "Inheritance (:), base() & sealed Classes",
                track: "OOP_FILES",
                intro: "A child class inherits all non-private members of a parent class with <code>:</code> and chains into the parent constructor via <code>: base(...)</code>. Mark a class <code>sealed</code> to forbid further subclassing.",
                sections: [
                    {
                        heading: "Employee -> Developer Inheritance with base()",
                        codeTitle: "InheritanceDemo.cs",
                        code: `using System;

class Employee
{
    public string Name { get; }
    public decimal Salary { get; }

    public Employee(string name, decimal salary)
    {
        Name = name;
        Salary = salary;
    }
}

sealed class Developer : Employee
{
    public string Language { get; }

    public Developer(string name, decimal salary, string lang)
        : base(name, salary)
    {
        Language = lang;
    }
}

class Program
{
    static void Main()
    {
        var dev = new Developer("Bikash", 55000M, "C#");
        Console.WriteLine($"{dev.Name} earns Rs. {dev.Salary} | Stack: {dev.Language}");
    }
}`,
                        output: `Bikash earns Rs. 55000 | Stack: C#`,
                        dryRun: "<code>: base(name, salary)</code> runs the <code>Employee</code> constructor first so <code>Name</code> and <code>Salary</code> are initialized cleanly before <code>Developer</code> sets <code>Language</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Make Manager inherit from Employee and forward 'name' to the parent constructor:",
                    template: `class Manager ___0___ Employee
{
    public Manager(string name) : ___1___(name) { }
}`,
                    answers: [":", "base"],
                    hint: "Colon indicates inheritance; base calls the parent constructor."
                }
            },
            {
                id: "cs_polymorphism_virtual",
                title: "Runtime Polymorphism: virtual & override",
                track: "OOP_FILES",
                intro: "In C#, methods are non-virtual by default. To enable runtime polymorphism, mark the base method <strong><code>virtual</code></strong> and the derived method <strong><code>override</code></strong>!",
                sections: [
                    {
                        heading: "Polymorphic Payment Checkout Loop",
                        codeTitle: "PolymorphismDemo.cs",
                        code: `using System;

class Payment
{
    public virtual void Pay(decimal amt)
        => Console.WriteLine($"Generic payment: Rs. {amt}");
}

class UpiPayment : Payment
{
    public override void Pay(decimal amt)
        => Console.WriteLine($"Paid Rs. {amt} via UPI QR");
}

class CardPayment : Payment
{
    public override void Pay(decimal amt)
        => Console.WriteLine($"Paid Rs. {amt} via Debit Card");
}

class Program
{
    static void Main()
    {
        Payment[] methods = { new UpiPayment(), new CardPayment() };
        foreach (Payment m in methods)
        {
            m.Pay(499M);
        }
    }
}`,
                        output: `Paid Rs. 499 via UPI QR
Paid Rs. 499 via Debit Card`,
                        dryRun: "Even though the loop variable is typed as base class <code>Payment</code>, C# dispatches <code>m.Pay(499M)</code> to each object's true runtime override!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Mark the parent method as overridable and override it in the child class:",
                    template: `class Animal { public ___0___ void Speak() => Console.WriteLine("..."); }
class Dog : Animal { public ___1___ void Speak() => Console.WriteLine("Bark!"); }`,
                    answers: ["virtual", "override"],
                    hint: "Base uses virtual; derived uses override."
                }
            },
            {
                id: "cs_static_readonly_this",
                title: "static Members, readonly Fields & this Keyword",
                track: "OOP_FILES",
                intro: "Use <code>static</code> for shared class-wide state/counters, <code>readonly</code> for fields locked after construction, and <code>this</code> to disambiguate instance fields from parameters.",
                sections: [
                    {
                        heading: "Auto-Incrementing Student ID with static & readonly",
                        codeTitle: "StaticReadonlyDemo.cs",
                        code: `using System;

class Learner
{
    private static int _nextId = 100;   // Shared across ALL instances!
    public readonly int Id;             // Set once in constructor, then locked!
    public string Name { get; }

    public Learner(string name)
    {
        this.Id = ++_nextId;
        this.Name = name;
    }

    public static int TotalCreated => _nextId - 100;
}

class Program
{
    static void Main()
    {
        var a = new Learner("Aarav");
        var b = new Learner("Sneha");
        Console.WriteLine($"#{a.Id} {a.Name}, #{b.Id} {b.Name}");
        Console.WriteLine($"Total Created: {Learner.TotalCreated}");
    }
}`,
                        output: `#101 Aarav, #102 Sneha
Total Created: 2`,
                        dryRun: "Unlike <code>const</code> (must be known at compile time), <code>readonly</code> lets every <code>Learner</code> receive a unique runtime <code>Id</code> in its constructor and guarantees it can never be altered afterward!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What is the key difference between 'const' and 'readonly' fields in C#?",
                    options: [
                        "const is set at compile time; readonly can be assigned dynamically once inside the constructor",
                        "readonly can be changed anytime inside any method",
                        "const works only on strings",
                        "There is no difference"
                    ],
                    correctIndex: 0,
                    explanation: "const values must be compile-time literals, while readonly fields can be set once per object in the constructor."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 7: INTERFACES, ENUMS, EXCEPTIONS & FILE I/O (LESSONS 31 - 35)
    // =========================================================================
    {
        moduleTitle: "7. Interfaces, Enums, Exceptions & Files",
        track: "OOP_FILES",
        lessons: [
            {
                id: "cs_abstract_interface",
                title: "Abstract Classes vs Multiple Interfaces (I...)",
                track: "OOP_FILES",
                intro: "A C# class can inherit from only ONE base class, but it can implement <strong>as many Interfaces as needed</strong>—making interfaces the backbone of clean, testable .NET architecture!",
                sections: [
                    {
                        heading: "Implementing Multiple Interfaces on One Class",
                        codeTitle: "InterfaceDemo.cs",
                        code: `using System;

interface IPrintable { void Print(); }
interface IEmailable { void SendEmail(string to); }

class Invoice : IPrintable, IEmailable
{
    public int Number { get; }
    public Invoice(int num) => Number = num;

    public void Print() => Console.WriteLine($"Printing Invoice #{Number}");
    public void SendEmail(string to) => Console.WriteLine($"Emailed Invoice #{Number} to {to}");
}

class Program
{
    static void Main()
    {
        var inv = new Invoice(2026);
        inv.Print();
        inv.SendEmail("client@example.in");
    }
}`,
                        output: `Printing Invoice #2026
Emailed Invoice #2026 to client@example.in`,
                        dryRun: "By C# convention, every interface name starts with capital <strong><code>I</code></strong> (<code>IEnumerable</code>, <code>IDisposable</code>, <code>IPrintable</code>). You cannot instantiate an <code>abstract class</code> or <code>interface</code> with <code>new</code>."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "How many base classes and how many interfaces can a single C# class inherit/implement?",
                    options: [
                        "Multiple base classes, 1 interface",
                        "At most 1 base class, but multiple interfaces",
                        "At most 1 base class and 1 interface",
                        "Unlimited base classes and unlimited interfaces"
                    ],
                    correctIndex: 1,
                    explanation: "C# supports single class inheritance and multiple interface implementation."
                }
            },
            {
                id: "cs_enums",
                title: "Enums — Strongly Typed Named Constants",
                track: "OOP_FILES",
                intro: "An <strong><code>enum</code></strong> replaces cryptic numbers like <code>status = 1</code> with clear, compiler-checked names like <code>OrderStatus.Shipped</code>.",
                sections: [
                    {
                        heading: "Using enum with a Switch Expression",
                        codeTitle: "EnumDemo.cs",
                        code: `using System;

enum OrderStatus { Pending, Shipped, Delivered }

class Program
{
    static void Main()
    {
        OrderStatus current = OrderStatus.Shipped;
        string msg = current switch
        {
            OrderStatus.Pending   => "Packing your items...",
            OrderStatus.Shipped   => "Package is on the way!",
            OrderStatus.Delivered => "Delivered successfully!",
            _                     => "Unknown status"
        };

        Console.WriteLine($"{current} ({(int)current}): {msg}");
    }
}`,
                        output: `Shipped (1): Package is on the way!`,
                        dryRun: "By default, the first enum item starts at integer <code>0</code> (<code>Pending = 0</code>, <code>Shipped = 1</code>, <code>Delivered = 2</code>), and you can also assign custom numbers like <code>HttpOk = 200</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Define an enum named Priority with Low, Medium, and High:",
                    template: `___0___ Priority { Low, Medium, High }`,
                    answers: ["enum"],
                    hint: "4-letter lowercase keyword."
                }
            },
            {
                id: "cs_exceptions",
                title: "Exception Handling: try, catch, finally & throw",
                track: "OOP_FILES",
                intro: "Catch expected runtime failures cleanly with specific <code>catch</code> blocks first, guarantee cleanup inside <code>finally</code>, and raise validation errors using <code>throw</code>.",
                sections: [
                    {
                        heading: "Safe Bill Splitter with throw, catch & finally",
                        codeTitle: "ExceptionsDemo.cs",
                        code: `using System;

class ExceptionsDemo
{
    static decimal SplitBill(decimal total, int people)
    {
        if (people <= 0)
            throw new ArgumentException("People count must be greater than 0!");
        return total / people;
    }

    static void Main()
    {
        try
        {
            Console.WriteLine($"4 people: Rs. {SplitBill(1000M, 4)}");
            Console.WriteLine($"0 people: Rs. {SplitBill(1000M, 0)}");
        }
        catch (ArgumentException ex)
        {
            Console.WriteLine($"Validation Error: {ex.Message}");
        }
        finally
        {
            Console.WriteLine("Bill check completed.");
        }
    }
}`,
                        output: `4 people: Rs. 250
Validation Error: People count must be greater than 0!
Bill check completed.`,
                        dryRun: "Always place specific exception types (like <code>ArgumentException</code> or <code>FormatException</code>) BEFORE a general <code>catch (Exception ex)</code> block—otherwise the general block swallows everything!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Throw a new ArgumentException and guarantee cleanup runs whether an error occurs or not:",
                    template: `try { ___0___ new ArgumentException("Bad input"); }
catch (ArgumentException ex) { Console.WriteLine(ex.Message); }
___1___ { Console.WriteLine("Cleanup done"); }`,
                    answers: ["throw", "finally"],
                    hint: "throw raises an exception; finally always executes."
                }
            },
            {
                id: "cs_file_io",
                title: "Quick File Handling with System.IO.File",
                track: "OOP_FILES",
                intro: "<code>System.IO.File</code> handles small-to-medium text files in a single readable line—automatically opening, writing/reading UTF-8 text, and closing the file handle!",
                sections: [
                    {
                        heading: "WriteAllText, AppendAllText & ReadAllText",
                        codeTitle: "FileDemo.cs",
                        code: `using System;
using System.IO;

class FileDemo
{
    static void Main()
    {
        string path = "notes.txt";
        File.WriteAllText(path, "Line 1: C# File I/O\\n");
        File.AppendAllText(path, "Line 2: Saved safely!\\n");

        if (File.Exists(path))
        {
            string content = File.ReadAllText(path);
            Console.Write(content);
        }
    }
}`,
                        output: `Line 1: C# File I/O
Line 2: Saved safely!`,
                        dryRun: "• <code>File.WriteAllText</code> creates or <strong>overwrites</strong> the file.<br>• <code>File.AppendAllText</code> safely adds to the end.<br>• Always check <code>File.Exists(path)</code> before reading to avoid a <code>FileNotFoundException</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Read the entire contents of \"data.txt\" into a string using System.IO.File:",
                    template: `string text = File.___0___("data.txt");`,
                    answers: ["ReadAllText"],
                    hint: "PascalCase method: ReadAllText."
                }
            },
            {
                id: "cs_using_streams",
                title: "Streaming Large Files Safely with 'using' & StreamReader",
                track: "OOP_FILES",
                intro: "For huge CSVs or server logs, never load the entire file into RAM at once—stream line-by-line with <code>StreamReader</code> and a modern <strong><code>using</code> declaration</strong> so .NET closes the file automatically!",
                sections: [
                    {
                        heading: "Auto-Disposing StreamWriter & StreamReader",
                        codeTitle: "StreamDemo.cs",
                        code: `using System;
using System.IO;

class StreamDemo
{
    static void Main()
    {
        string path = "log.txt";
        using (var writer = new StreamWriter(path))
        {
            writer.WriteLine("101,Aarav,88");
            writer.WriteLine("102,Priya,94");
        }   // writer.Dispose() runs automatically right here!

        using var reader = new StreamReader(path);
        string? line;
        while ((line = reader.ReadLine()) != null)
        {
            Console.WriteLine("Row: " + line);
        }
    }
}`,
                        output: `Row: 101,Aarav,88
Row: 102,Priya,94`,
                        dryRun: "Any class implementing <code>IDisposable</code> (like <code>StreamReader</code>, <code>SqlConnection</code>, or <code>HttpClient</code>) should be wrapped with <code>using</code>—C#'s clean equivalent to Python's <code>with open()</code>!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Why should you wrap a StreamReader or StreamWriter in a C# 'using' statement?",
                    options: [
                        "To make text uppercase automatically",
                        "To guarantee Dispose() closes the file handle automatically even if an exception occurs",
                        "To convert the file into JSON",
                        "Because C# forbids reading files without it"
                    ],
                    correctIndex: 1,
                    explanation: "The using statement compiles to a try/finally block that guarantees Dispose() releases OS file handles cleanly."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 8: COLLECTIONS, GENERICS, LINQ & MODERN .NET (LESSONS 36 - 40)
    // =========================================================================
    {
        moduleTitle: "8. Collections, LINQ & Modern .NET",
        track: "LINQ_NET",
        lessons: [
            {
                id: "cs_collections_list_dict",
                title: "List<T>, Dictionary<K,V> (TryGetValue) & HashSet<T>",
                track: "LINQ_NET",
                intro: "<code>System.Collections.Generic</code> ships fast, strongly typed containers for every real-world need: <code>List&lt;T&gt;</code> for dynamic lists, <code>Dictionary&lt;K, V&gt;</code> for O(1) lookups, and <code>HashSet&lt;T&gt;</code> for unique sets!",
                sections: [
                    {
                        heading: "List, Safe Dictionary Lookup & Auto-Unique HashSet",
                        codeTitle: "CollectionsDemo.cs",
                        code: `using System;
using System.Collections.Generic;

class CollectionsDemo
{
    static void Main()
    {
        var courses = new List<string> { "C#", "SQL" };
        courses.Add("ASP.NET");
        Console.WriteLine($"List ({courses.Count}): {string.Join(", ", courses)}");

        var fees = new Dictionary<string, decimal>
        {
            ["C#"] = 4500M,
            ["Python"] = 4000M
        };
        if (fees.TryGetValue("C#", out decimal csFee))
            Console.WriteLine($"C# Fee: Rs. {csFee}");

        var uniqueRolls = new HashSet<int> { 101, 102, 101, 104 };
        Console.WriteLine($"Unique rolls count: {uniqueRolls.Count}");
    }
}`,
                        output: `List (3): C#, SQL, ASP.NET
C# Fee: Rs. 4500
Unique rolls count: 3`,
                        dryRun: "Remember: fixed arrays use <code>.Length</code>, whereas generic collections (<code>List</code>, <code>Dictionary</code>, <code>HashSet</code>) use <code>.Count</code>. Always prefer <code>TryGetValue</code> over <code>dict[key]</code> when a key might not exist!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Add \"LINQ\" to List<string> topics and check how many elements it holds:",
                    template: `topics.___0___("LINQ");
int total = topics.___1___;`,
                    answers: ["Add", "Count"],
                    hint: "List uses .Add() and .Count (not .Length!)."
                }
            },
            {
                id: "cs_generics_lambdas",
                title: "Generics (<T>), Func / Action & Lambda Expressions (=>)",
                track: "LINQ_NET",
                intro: "<strong>Generics</strong> let one type-safe method handle any type, while <strong><code>Func</code> / <code>Action</code></strong> and <strong>Lambdas (<code>=&gt;</code>)</strong> let you pass behavior cleanly as arguments.",
                sections: [
                    {
                        heading: "Generic Box<T> + Func & Action Lambdas",
                        codeTitle: "GenericsLambdaDemo.cs",
                        code: `using System;

class Box<T>
{
    public T Value { get; }
    public Box(T value) => Value = value;
}

class Program
{
    static void Main()
    {
        var numBox = new Box<int>(42);
        var txtBox = new Box<string>("Modern .NET");
        Console.WriteLine($"{numBox.Value} | {txtBox.Value}");

        Func<int, int> square = x => x * x;
        Action<string> notify = msg => Console.WriteLine($"[INFO] {msg}");

        notify($"Square of 9 is {square(9)}");
    }
}`,
                        output: `42 | Modern .NET
[INFO] Square of 9 is 81`,
                        dryRun: "In <code>Func&lt;T1, ..., TResult&gt;</code>, the <strong>last</strong> type parameter is ALWAYS the return type. Use <code>Action&lt;...&gt;</code> when the lambda returns <code>void</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Write a Func<int, int> lambda that doubles its input x:",
                    template: `Func<int, int> dbl = x ___0___ x * ___1___;`,
                    answers: ["=>", "2"],
                    hint: "C# lambda arrow is =>."
                }
            },
            {
                id: "cs_linq_queries",
                title: "LINQ — Powerful Filtering, Sorting & Projection in C#",
                track: "LINQ_NET",
                intro: "<strong>LINQ</strong> (<code>using System.Linq;</code>) lets you query arrays, Lists, JSON, and SQL databases (via Entity Framework Core) using the exact same expressive C# methods!",
                sections: [
                    {
                        heading: "Where, OrderByDescending & Select Pipeline",
                        codeTitle: "LinqDemo.cs",
                        code: `using System;
using System.Collections.Generic;
using System.Linq;

record Learner(string Name, string Batch, int Marks);

class Program
{
    static void Main()
    {
        var list = new List<Learner>
        {
            new("Aarav", "C#", 88),
            new("Priya", "Java", 94),
            new("Rohan", "C#", 72),
            new("Sneha", "C#", 91)
        };

        var topNames = list
            .Where(s => s.Marks >= 85)
            .OrderByDescending(s => s.Marks)
            .Select(s => $"{s.Name} ({s.Marks})")
            .ToList();

        Console.WriteLine("Toppers: " + string.Join(", ", topNames));
        Console.WriteLine($"C# Batch Avg: {list.Where(s => s.Batch == "C#").Average(s => s.Marks):F1}");
    }
}`,
                        output: `Toppers: Priya (94), Sneha (91), Aarav (88)
C# Batch Avg: 83.7`,
                        dryRun: "LINQ uses <strong>deferred execution</strong>: <code>.Where()</code> and <code>.Select()</code> build a lightweight query plan and only run when materialized by <code>.ToList()</code>, <code>.Count()</code>, <code>.Average()</code>, or <code>foreach</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Filter List<int> nums to keep only numbers > 50 using LINQ:",
                    template: `var high = nums.___0___(n => n > 50).___1___();`,
                    answers: ["Where", "ToList"],
                    hint: "LINQ filter method is Where; materialize to a List with ToList()."
                }
            },
            {
                id: "cs_null_records",
                title: "Null Safety (?, ?., ??) & Modern record Types (C# 9+)",
                track: "LINQ_NET",
                intro: "Modern C# prevents null crashes using <code>?.</code> and <code>??</code>, and turns verbose data classes into clean one-line immutable <strong><code>record</code></strong> models with built-in value equality!",
                sections: [
                    {
                        heading: "Null-Coalescing Fallbacks + Immutable record with 'with'",
                        codeTitle: "ModernCSharpDemo.cs",
                        code: `using System;

public record Product(string Name, decimal Price);

class Program
{
    static void Main()
    {
        string? nickname = null;
        string display = nickname?.ToUpper() ?? "GUEST";
        Console.WriteLine($"Welcome, {display}!");

        var p1 = new Product("Keyboard", 1200M);
        var p2 = new Product("Keyboard", 1200M);
        var discounted = p1 with { Price = 999M };  // Non-destructive copy!

        Console.WriteLine($"p1 == p2 (Value Equality)? {p1 == p2}");
        Console.WriteLine(discounted);
    }
}`,
                        output: `Welcome, GUEST!
p1 == p2 (Value Equality)? True
Product { Name = Keyboard, Price = 999 }`,
                        dryRun: "For a regular <code>class</code>, <code>p1 == p2</code> would be <code>False</code> (different memory objects). For a <code>record</code>, C# compares all property values automatically—and prints a clean <code>ToString()</code> for free!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Return userInput if non-null, otherwise fall back to \"Anonymous\" using the null-coalescing operator:",
                    template: `string label = userInput ___0___ "Anonymous";`,
                    answers: ["??"],
                    hint: "Two question marks."
                }
            },
            {
                id: "cs_async_await_roadmap",
                title: "Asynchronous C# (async / await) + Your .NET Mastery Roadmap",
                track: "LINQ_NET",
                intro: "<strong><code>async</code> / <code>await</code></strong> lets your C# web APIs, desktop apps, and games perform slow I/O (HTTP APIs, SQL queries, file downloads) without freezing the app or wasting server threads!",
                sections: [
                    {
                        heading: "Clean Async Method Returning Task<string>",
                        codeTitle: "AsyncDemo.cs",
                        code: `using System;
using System.Threading.Tasks;

class AsyncDemo
{
    static async Task<string> FetchWeatherAsync(string city)
    {
        await Task.Delay(200);   // Non-blocking wait (simulates API call)
        return $"{city}: 29°C, Clear Sky";
    }

    static async Task Main()
    {
        Console.WriteLine("Fetching weather...");
        string report = await FetchWeatherAsync("Bhubaneswar");
        Console.WriteLine(report);
    }
}`,
                        output: `Fetching weather...
Bhubaneswar: 29°C, Clear Sky`,
                        dryRun: "By .NET convention, async method names end with <code>Async</code> (<code>FetchWeatherAsync</code>) and return <code>Task</code> (void-equivalent) or <code>Task&lt;T&gt;</code>. Avoid <code>async void</code> except for UI event handlers!"
                    },
                    {
                        heading: "🎓 Your C# & .NET Developer Mastery Roadmap",
                        bullets: [
                            "<strong>Core Fluency:</strong> <code>decimal</code> for money, <code>int.TryParse()</code>, <code>$</code> interpolation, <code>StringBuilder</code>, switch expressions, <code>foreach</code>, and <code>ref</code>/<code>out</code>.",
                            "<strong>Clean OOP &amp; .NET Idioms:</strong> Properties (<code>{ get; private set; }</code>), <code>virtual</code>/<code>override</code>, Interfaces (<code>I...</code>), <code>using</code> for disposables, <code>List&lt;T&gt;</code>/<code>Dictionary</code>, LINQ, <code>record</code>, and <code>async</code>/<code>await</code>.",
                            "<strong>Choose Your Career Track:</strong> <strong>Web &amp; Cloud APIs</strong> (ASP.NET Core + Entity Framework Core + SQL), <strong>2D/3D Game Development</strong> (Unity Engine with C#), or <strong>Cross-Platform Apps</strong> (.NET MAUI / Blazor)!"
                        ]
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Mark the method asynchronous and await the Task<int> helper GetScoreAsync():",
                    template: `static ___0___ Task ShowAsync()
{
    int score = ___1___ GetScoreAsync();
    Console.WriteLine(score);
}`,
                    answers: ["async", "await"],
                    hint: "async on the method header; await before calling the Task."
                }
            }
        ]
    }
];
