const fs = require("fs");
const ExcelJS = require("exceljs");
const path = require("path");

async function generateExcel() {
  try {
    // Read the markdown file
    const content = fs.readFileSync("TESTING_CASES.md", "utf-8");

    // Create a new workbook
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Test Cases");

    // Set up the header
    const headers = [
      "Test ID",
      "Test Name",
      "Category",
      "Steps",
      "Expected Result",
      "Validation Criteria",
      "Priority"
    ];
    worksheet.addRow(headers);

    // Style the header row
    const headerRow = worksheet.getRow(1);
    headerRow.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 11 };
    headerRow.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF4472C4" }
    };
    headerRow.alignment = {
      horizontal: "center",
      vertical: "top",
      wrapText: true
    };

    // Set column widths
    worksheet.columns = [
      { width: 15 },
      { width: 40 },
      { width: 20 },
      { width: 50 },
      { width: 50 },
      { width: 50 },
      { width: 12 }
    ];

    // Parse test cases
    const testRegex =
      /\- \*\*(\w+-\w+-\d+)\*\*: ([^\n]+)\n([\s\S]*?)(?=\n- \*\*|\n\n##|\n\n###|$)/g;
    const categoryRegex = /### ([\d.]+\s+.+)/g;

    let categoryMatch;
    const categories = new Map();
    while ((categoryMatch = categoryRegex.exec(content)) !== null) {
      categories.set(categoryMatch.index, categoryMatch[1].trim());
    }

    let testMatch;
    let currentCategory = "General";
    const categoryKeys = Array.from(categories.keys()).sort((a, b) => a - b);
    let categoryIndex = 0;

    while ((testMatch = testRegex.exec(content)) !== null) {
      // Update category if needed
      while (
        categoryIndex < categoryKeys.length &&
        testMatch.index >= categoryKeys[categoryIndex]
      ) {
        currentCategory = categories.get(categoryKeys[categoryIndex]);
        categoryIndex++;
      }

      const testId = testMatch[1];
      const testName = testMatch[2];
      const testDetails = testMatch[3];

      // Extract details
      let steps = "";
      let expected = "";
      let validation = "";

      const stepsMatch = testDetails.match(/- Steps: ([^\n]+(?:\n  [^\n]+)*)/);
      if (stepsMatch) {
        steps = stepsMatch[1].replace(/\n  /g, " ").trim();
      }

      const expectedMatch = testDetails.match(
        /- Expected: ([^\n]+(?:\n  [^\n]+)*)/
      );
      if (expectedMatch) {
        expected = expectedMatch[1].replace(/\n  /g, " ").trim();
      }

      const validationMatch = testDetails.match(
        /- Validation: ([^\n]+(?:\n  [^\n]+)*)/
      );
      if (validationMatch) {
        validation = validationMatch[1].replace(/\n  /g, " ").trim();
      }

      // Determine priority
      let priority = "Low";
      if (testId.includes("AUTH") || testId.includes("INT")) {
        priority = "Critical";
      } else if (
        testId.includes("LEARN") ||
        testId.includes("EMP") ||
        testId.includes("ADMIN") ||
        testId.includes("PROG")
      ) {
        priority = "High";
      } else if (
        testId.includes("VAL") ||
        testId.includes("PAGE") ||
        testId.includes("TABLE") ||
        testId.includes("NAV")
      ) {
        priority = "Medium";
      }

      // Extract category name
      const categoryName = currentCategory.split(" ").slice(-1)[0];

      // Add row
      const row = worksheet.addRow([
        testId,
        testName,
        categoryName,
        steps,
        expected,
        validation,
        priority
      ]);

      // Style data rows
      row.alignment = { horizontal: "left", vertical: "top", wrapText: true };
      row.font = { size: 10 };

      // Add borders to all cells
      row.eachCell((cell) => {
        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" }
        };
      });
    }

    // Freeze header row
    worksheet.views = [{ state: "frozen", ySplit: 1 }];

    // Set row height for header
    worksheet.getRow(1).height = 30;

    // Add borders to header
    headerRow.eachCell((cell) => {
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" }
      };
    });

    // Save the file
    await workbook.xlsx.writeFile("Career_Portal_Testing_Cases.xlsx");
    console.log(
      "✅ Excel file created successfully: Career_Portal_Testing_Cases.xlsx"
    );
  } catch (error) {
    console.error("❌ Error generating Excel file:", error.message);
  }
}

generateExcel();
