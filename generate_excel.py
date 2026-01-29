import re
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

# Read the markdown file
with open('TESTING_CASES.md', 'r', encoding='utf-8') as f:
    content = f.read()

# Create a new workbook
wb = openpyxl.Workbook()
ws = wb.active
ws.title = "Test Cases"

# Set up the header
headers = ["Test ID", "Test Name", "Category", "Steps", "Expected Result", "Validation Criteria", "Priority"]
ws.append(headers)

# Style the header row
header_fill = PatternFill(start_color="4472C4", end_color="4472C4", fill_type="solid")
header_font = Font(bold=True, color="FFFFFF", size=11)
header_alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
border = Border(
    left=Side(style='thin'),
    right=Side(style='thin'),
    top=Side(style='thin'),
    bottom=Side(style='thin')
)

for cell in ws[1]:
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = header_alignment
    cell.border = border

# Parse the markdown to extract test cases
# Split by test ID pattern
test_pattern = r'\- \*\*(\w+-\w+-\d+)\*\*: ([^\n]+)\n'
tests = re.findall(test_pattern, content)

# Extract full test case details
test_sections = content.split('### ')
current_category = ""
category_map = {}

for section in test_sections:
    # Extract category name
    category_match = re.match(r'(\d+\.\d+\s+.+)\n', section)
    if category_match:
        current_category = category_match.group(1).strip()
    
    # Extract individual tests
    test_blocks = re.split(r'- \*\*([^:]+)\*\*: ([^\n]+)\n', section)
    
    for i in range(1, len(test_blocks), 4):
        if i + 3 < len(test_blocks):
            test_id = test_blocks[i]
            test_name = test_blocks[i + 1]
            test_details = test_blocks[i + 2]
            
            # Parse test details
            steps = ""
            expected = ""
            validation = ""
            
            # Extract steps
            steps_match = re.search(r'- Steps: ([^\n]+(?:\n  [^\n]+)*)', test_details)
            if steps_match:
                steps = steps_match.group(1).replace('\n  ', ' ')
            
            # Extract expected
            expected_match = re.search(r'- Expected: ([^\n]+(?:\n  [^\n]+)*)', test_details)
            if expected_match:
                expected = expected_match.group(1).replace('\n  ', ' ')
            
            # Extract validation
            validation_match = re.search(r'- Validation: ([^\n]+(?:\n  [^\n]+)*)', test_details)
            if validation_match:
                validation = validation_match.group(1).replace('\n  ', ' ')
            
            if test_id and test_name:
                # Determine priority based on test ID
                if 'AUTH' in test_id or 'INT' in test_id:
                    priority = "Critical"
                elif any(x in test_id for x in ['LEARN', 'EMP', 'ADMIN', 'PROG']):
                    priority = "High"
                elif any(x in test_id for x in ['VAL', 'PAGE', 'TABLE', 'NAV']):
                    priority = "Medium"
                else:
                    priority = "Low"
                
                # Extract category from section
                category = current_category.split(' ')[-1] if current_category else "General"
                
                ws.append([test_id, test_name, category, steps, expected, validation, priority])

# Set column widths
ws.column_dimensions['A'].width = 15
ws.column_dimensions['B'].width = 40
ws.column_dimensions['C'].width = 20
ws.column_dimensions['D'].width = 50
ws.column_dimensions['E'].width = 50
ws.column_dimensions['F'].width = 50
ws.column_dimensions['G'].width = 12

# Apply cell styling to data rows
for row in ws.iter_rows(min_row=2, max_row=ws.max_row):
    for cell in row:
        cell.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
        cell.border = border

# Set row height for header
ws.row_dimensions[1].height = 30

# Freeze the header row
ws.freeze_panes = 'A2'

# Save the workbook
wb.save('Career_Portal_Testing_Cases.xlsx')
print("Excel file created successfully: Career_Portal_Testing_Cases.xlsx")
