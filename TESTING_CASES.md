# Career Portal Client - Testing Cases

## Overview

This document contains comprehensive testing cases for the FASSET Career Portal Client. The application is a React-based portal for learners, employers, and administrators to manage career pathways, programs, and applications.

---

## 1. AUTHENTICATION & AUTHORIZATION

### 1.1 Login Functionality

- **TC-AUTH-001**: User Login with Valid Credentials

  - Steps: Navigate to /login, enter valid email and password, click Login
  - Expected: User authenticated, redirected to appropriate dashboard (learner/admin/employer)
  - Validation: Token stored in localStorage, userInfo query succeeds

- **TC-AUTH-002**: User Login with Invalid Email

  - Steps: Enter invalid email format, click Login
  - Expected: Form validation error displayed
  - Validation: Email field shows error message

- **TC-AUTH-003**: User Login with Invalid Password

  - Steps: Enter correct email but wrong password, click Login
  - Expected: Authentication error message displayed
  - Validation: Error alert shows "Invalid credentials"

- **TC-AUTH-004**: Login with Empty Fields

  - Steps: Leave email/password empty, click Login
  - Expected: Form validation errors
  - Validation: Required field indicators shown

- **TC-AUTH-005**: Redirect Based on User Type
  - Steps: Login as different user types (student, admin, employer)
  - Expected: Each redirects to appropriate dashboard
  - Validation: Student→/dashboard, Admin→AdminHome, Employer→EmployerDashboard

### 1.2 Registration Functionality

- **TC-AUTH-006**: Register New Learner

  - Steps: Navigate to /register, fill learner registration form, submit
  - Expected: Account created, email verification sent
  - Validation: User created in database, verification email sent

- **TC-AUTH-007**: Register New Employer

  - Steps: Navigate to /register, select employer option, fill form, submit
  - Expected: Employer account created, pending approval status
  - Validation: Employer status = "pending", approval notification sent to admins

- **TC-AUTH-008**: Duplicate Email Registration

  - Steps: Register with email already in system
  - Expected: Error message displayed
  - Validation: "Email already registered" error shown

- **TC-AUTH-009**: Password Strength Validation

  - Steps: Register with weak password
  - Expected: Password strength indicator shown, validation error if too weak
  - Validation: Password must meet complexity requirements

- **TC-AUTH-010**: Email Verification
  - Steps: Register, click verification link in email
  - Expected: Email verified, account activated
  - Validation: User status = "active"

### 1.3 Password Recovery

- **TC-AUTH-011**: Forgot Password Flow

  - Steps: Click "Forgot Password", enter email, submit
  - Expected: Reset link sent to email
  - Validation: Password reset email received

- **TC-AUTH-012**: Reset Password with Valid Token

  - Steps: Click reset link, enter new password, submit
  - Expected: Password updated, redirected to login
  - Validation: Can login with new password

- **TC-AUTH-013**: Reset Password with Expired Token
  - Steps: Use expired reset token
  - Expected: Error message, option to request new link
  - Validation: "Link expired" message shown

### 1.4 Logout & Session Management

- **TC-AUTH-014**: User Logout

  - Steps: Click logout button in navigation
  - Expected: User logged out, redirected to home page
  - Validation: Token removed, localStorage cleared

- **TC-AUTH-015**: Session Timeout

  - Steps: Keep session idle for extended period
  - Expected: Session expires, user logged out
  - Validation: Redirected to login with "Session expired" message

- **TC-AUTH-016**: Token Refresh
  - Steps: Perform action with expired token
  - Expected: Token automatically refreshed
  - Validation: User remains logged in

---

## 2. LEARNER DASHBOARD & PROFILE

### 2.1 Dashboard Display

- **TC-LEARN-001**: Learner Dashboard Load

  - Steps: Login as learner, navigate to /dashboard
  - Expected: Dashboard displays with profile cards and statistics
  - Validation: Overview data loads, no errors in console

- **TC-LEARN-002**: Dashboard Statistics Display

  - Steps: View dashboard
  - Expected: Shows unread notifications count, profile completion %
  - Validation: Correct counts displayed

- **TC-LEARN-003**: Programme Interests Display
  - Steps: View learner programmes section on dashboard
  - Expected: Selected programmes shown with status
  - Validation: Programme list accurate

### 2.2 Learner Profile Information

- **TC-LEARN-004**: View Profile Information

  - Steps: Navigate to /profile or learner details page
  - Expected: All profile sections display (personal, education, skills, etc.)
  - Validation: Data matches database

- **TC-LEARN-005**: Edit Basic Information

  - Steps: Edit personal details (name, email, phone), save
  - Expected: Changes saved and reflected
  - Validation: Database updated, changes visible on refresh

- **TC-LEARN-006**: Edit Student Address

  - Steps: Edit address fields, save
  - Expected: Address updated
  - Validation: New address displayed in profile

- **TC-LEARN-007**: Add Basic Education

  - Steps: Click Add Education, fill form, submit
  - Expected: Education record created
  - Validation: Record appears in Basic Education table

- **TC-LEARN-008**: Edit Basic Education

  - Steps: Click edit on existing education record, modify, save
  - Expected: Record updated
  - Validation: Changes reflected in table

- **TC-LEARN-009**: Delete Basic Education
  - Steps: Click delete on education record, confirm
  - Expected: Record removed from table
  - Validation: Record no longer visible, database updated

### 2.3 Tertiary Education

- **TC-LEARN-010**: Add Tertiary Education

  - Steps: Click Add Tertiary, fill education level/field, submit
  - Expected: Tertiary education record created
  - Validation: Appears in Tertiary Education section

- **TC-LEARN-011**: Add Multiple Tertiary Educations

  - Steps: Add multiple tertiary education records
  - Expected: All records displayed
  - Validation: All records visible in table with pagination

- **TC-LEARN-012**: Delete Tertiary Education
  - Steps: Delete a tertiary education record
  - Expected: Record removed
  - Validation: Record deleted from database

### 2.4 Professional Skills

- **TC-LEARN-013**: Add Professional Skill

  - Steps: Click Add Skill, select skill, set level, submit
  - Expected: Skill added to profile
  - Validation: Skill appears in Professional Skills table

- **TC-LEARN-014**: Edit Professional Skill

  - Steps: Edit skill level, save
  - Expected: Skill updated
  - Validation: New level displayed

- **TC-LEARN-015**: Delete Professional Skill

  - Steps: Delete a skill
  - Expected: Skill removed
  - Validation: Skill no longer visible

- **TC-LEARN-016**: Skill Level Validation
  - Steps: Add skill with different levels (Beginner, Intermediate, Expert)
  - Expected: Each level option available and saveable
  - Validation: Correct level displayed

### 2.5 Certificates & Training

- **TC-LEARN-017**: Add Certificate

  - Steps: Click Add Certificate, fill course/year/institution, submit
  - Expected: Certificate record created
  - Validation: Appears in Certificates section

- **TC-LEARN-018**: Edit Certificate

  - Steps: Edit certificate details, save
  - Expected: Changes saved
  - Validation: Updated details displayed

- **TC-LEARN-019**: Delete Certificate

  - Steps: Delete certificate record
  - Expected: Record removed
  - Validation: Record no longer in table

- **TC-LEARN-020**: Download Certificate
  - Steps: Click download/view icon on certificate
  - Expected: Certificate file opens/downloads
  - Validation: File accessible

### 2.6 Attachments & Documents

- **TC-LEARN-021**: Upload Document

  - Steps: Click Upload, select file, submit
  - Expected: File uploaded
  - Validation: File stored, appears in attachments table

- **TC-LEARN-022**: Document Type Validation

  - Steps: Try uploading unsupported file type
  - Expected: Error message
  - Validation: "File type not supported" message shown

- **TC-LEARN-023**: File Size Validation

  - Steps: Try uploading file exceeding size limit
  - Expected: Error message
  - Validation: "File too large" message shown

- **TC-LEARN-024**: Required Documents Check

  - Steps: Verify required documents (Matric, ID, Qualification)
  - Expected: Alert if required documents missing
  - Validation: Warning shown when required docs absent

- **TC-LEARN-025**: Delete Document

  - Steps: Click delete on document, confirm
  - Expected: Document removed
  - Validation: Document deleted from database

- **TC-LEARN-026**: Download Document
  - Steps: Click view/download on document
  - Expected: Document downloads or opens
  - Validation: File accessible

### 2.7 Learner Programmes/Interests

- **TC-LEARN-027**: Select Programme Interests

  - Steps: Click programme checkboxes, save
  - Expected: Interests saved
  - Validation: Selected programmes marked, saved in database

- **TC-LEARN-028**: Update Programme Interests

  - Steps: Change selected programmes, save
  - Expected: Interests updated
  - Validation: New selections reflected

- **TC-LEARN-029**: View Programme Details

  - Steps: Click on selected programme to view details
  - Expected: Programme information displayed
  - Validation: Correct programme data shown

- **TC-LEARN-030**: Remove Programme Interest
  - Steps: Uncheck programme, save
  - Expected: Programme interest removed
  - Validation: Programme no longer selected

---

## 3. OPEN PROGRAMMES & APPLICATIONS

### 3.1 Browse Open Programmes

- **TC-PROG-001**: View Open Programmes List

  - Steps: Navigate to /programme-window (employer) or open programmes section
  - Expected: List of available programme windows displayed
  - Expected: Pagination works if >10 records

- **TC-PROG-002**: Search Programmes

  - Steps: Enter search term in search field, press enter
  - Expected: List filtered by search term
  - Validation: Only matching programmes shown

- **TC-PROG-003**: Filter by Status

  - Steps: Click status filter tabs (All, Published, Draft, etc.)
  - Expected: List filtered by selected status
  - Validation: Correct items displayed for each status

- **TC-PROG-004**: Sort Programmes

  - Steps: Click column headers to sort
  - Expected: List sorted by selected column
  - Validation: Data sorted correctly (ascending/descending)

- **TC-PROG-005**: Programme Window Details

  - Steps: Click on programme to view details
  - Expected: Programme details page loads
  - Validation: All details displayed correctly

- **TC-PROG-006**: Pagination Works
  - Steps: Navigate through pages in programme list
  - Expected: Different items shown on each page (10 per page)
  - Validation: Page count correct, data loads properly

### 3.2 Apply for Programme

- **TC-PROG-007**: Submit Application

  - Steps: Click Apply, review details, submit
  - Expected: Application created with status "submitted"
  - Validation: Confirmation message shown, application visible in applications list

- **TC-PROG-008**: Application Status Tracking

  - Steps: Submit application, check status
  - Expected: Status shows "submitted", updates when reviewed
  - Validation: Status changes reflected (shortlisted/rejected/approved)

- **TC-PROG-009**: View Application Details

  - Steps: Click on submitted application
  - Expected: All application details displayed
  - Validation: Learner info, selections, submission date shown

- **TC-PROG-010**: Cancel Application

  - Steps: Click cancel on pending application
  - Expected: Application cancelled
  - Validation: Status changes to "cancelled", confirmation shown

- **TC-PROG-011**: View Application Timeline
  - Steps: View application details
  - Expected: Timeline shows submitted/reviewed/shortlisted dates
  - Validation: Dates accurate and in correct order

---

## 4. EMPLOYER FUNCTIONALITY

### 4.1 Employer Dashboard

- **TC-EMP-001**: Employer Dashboard Load

  - Steps: Login as employer, view /dashboard
  - Expected: Dashboard displays with employer-specific metrics
  - Validation: Total windows, applications, unread notifications shown

- **TC-EMP-002**: Overview Metrics Cards

  - Steps: View overview section
  - Expected: Three cards show (Total Windows, Total Applications, Unread Notifications)
  - Validation: Numbers match backend data

- **TC-EMP-003**: Hiring Pipeline Chart

  - Steps: View hiring pipeline chart
  - Expected: Pie chart displays with color-coded statuses
  - Validation: Correct percentages shown

- **TC-EMP-004**: Application Trends Chart

  - Steps: View application trends
  - Expected: Line chart shows weekly application counts
  - Validation: Data points match API response

- **TC-EMP-005**: Learner Demographics Chart

  - Steps: View learner demographics by race
  - Expected: Pie chart displays demographic breakdown
  - Validation: All races represented, percentages correct

- **TC-EMP-006**: Applications by Province Chart

  - Steps: View province engagement chart
  - Expected: Bar chart shows applications by province
  - Validation: All provinces shown, correct counts

- **TC-EMP-007**: Window Performance Table

  - Steps: View window performance table
  - Expected: Table shows all programme windows with performance metrics
  - Validation: Fill rate calculated correctly, conditional coloring applied

- **TC-EMP-008**: Window Performance Pagination

  - Steps: Navigate through window performance table
  - Expected: 10 items per page, pagination works
  - Validation: Page selector shows correct count

- **TC-EMP-009**: Export Dashboard Data
  - Steps: Click export buttons on charts
  - Expected: CSV files download
  - Validation: File contains correct data

### 4.2 Employer Programme Windows

- **TC-EMP-010**: View Employer Programme Windows

  - Steps: Navigate to /employer/programme-window
  - Expected: List of employer's programme windows displayed
  - Validation: Only employer's windows shown

- **TC-EMP-011**: Search Programme Windows

  - Steps: Enter search term
  - Expected: Windows filtered by search
  - Validation: Search works, results accurate

- **TC-EMP-012**: Filter by Status

  - Steps: Click status filter tabs
  - Expected: Windows filtered by status
  - Validation: Correct windows shown for each status

- **TC-EMP-013**: Pagination with Correct Limit

  - Steps: View programme windows list
  - Expected: API called with `?page=X&limit=6`
  - Validation: Correct query parameters used

- **TC-EMP-014**: Create New Programme Window

  - Steps: Click Add Window, fill details, submit
  - Expected: Window created with status "draft"
  - Validation: Window appears in list, in draft status

- **TC-EMP-015**: Edit Programme Window

  - Steps: Click Edit on window, modify details, save
  - Expected: Changes saved
  - Validation: Updated details displayed

- **TC-EMP-016**: Submit Window for Approval

  - Steps: Click Submit on draft window
  - Expected: Status changes to "submitted"
  - Validation: Window sent for admin approval

- **TC-EMP-017**: Delete Programme Window

  - Steps: Click Delete on draft window, confirm
  - Expected: Window deleted
  - Validation: Window no longer in list

- **TC-EMP-018**: View Applications for Window
  - Steps: Click on window, view applications
  - Expected: All applications for window displayed
  - Validation: Correct application count shown

### 4.3 Employer Applications Management

- **TC-EMP-019**: View All Applications

  - Steps: Navigate to applications section
  - Expected: All applications to employer's windows displayed
  - Validation: Correct application count

- **TC-EMP-020**: Shortlist Applicant

  - Steps: Click Shortlist action on application
  - Expected: Application status changes to "shortlisted"
  - Validation: Status updated in database

- **TC-EMP-021**: Reject Application

  - Steps: Click Reject, optionally add comment, submit
  - Expected: Application rejected with comment
  - Validation: Status changed to "rejected", comment stored

- **TC-EMP-022**: View Applicant Details

  - Steps: Click on application to view details
  - Expected: Applicant profile and application details shown
  - Validation: All learner information displayed correctly

- **TC-EMP-023**: Download Applicant Document

  - Steps: View applicant details, click document download
  - Expected: Document downloads
  - Validation: File accessible

- **TC-EMP-024**: Filter Applications by Status

  - Steps: Click status filter
  - Expected: Applications filtered
  - Validation: Correct applications shown

- **TC-EMP-025**: Sort Applications

  - Steps: Click column header to sort
  - Expected: List sorted correctly
  - Validation: Sorting works (ascending/descending)

- **TC-EMP-026**: Search Applications
  - Steps: Enter search term (learner name, email)
  - Expected: Applications filtered
  - Validation: Search results accurate

### 4.4 Employer Reports

- **TC-EMP-027**: View Employer Reports

  - Steps: Navigate to /employer/reports
  - Expected: Reports page with employer-specific charts
  - Validation: Same charts as dashboard displayed

- **TC-EMP-028**: Export Reports Data

  - Steps: Click export buttons on each chart/table
  - Expected: CSV files download with all data
  - Validation: File contains correct, complete data

- **TC-EMP-029**: Reports Pagination
  - Steps: View window performance table in reports
  - Expected: Pagination works with correct counts
  - Validation: Page limits set correctly

---

## 5. ADMIN FUNCTIONALITY

### 5.1 Admin Dashboard

- **TC-ADMIN-001**: Admin Dashboard Load

  - Steps: Login as admin, view /dashboard
  - Expected: Admin-specific dashboard displayed
  - Validation: Admin statistics and charts shown

- **TC-ADMIN-002**: KPI Cards Display

  - Steps: View KPI section
  - Expected: Eight KPI cards shown (Users, Admins, Employers, Learners, Programmes, Windows, Approved Windows, Applications)
  - Validation: Correct counts displayed

- **TC-ADMIN-003**: Analytics Charts Display
  - Steps: View analytics section
  - Expected: Multiple analytics charts displayed
  - Validation: Charts load without errors

### 5.2 Learners Management

- **TC-ADMIN-004**: View All Learners

  - Steps: Navigate to /learners
  - Expected: List of all learners displayed
  - Validation: Pagination works, data loads

- **TC-ADMIN-005**: Search Learners

  - Steps: Enter search term (name, email, ID)
  - Expected: Results filtered
  - Validation: Search accurate

- **TC-ADMIN-006**: View Learner Details

  - Steps: Click View icon on learner
  - Expected: Full learner profile displayed
  - Validation: All sections visible

- **TC-ADMIN-007**: Edit Learner Information

  - Steps: Edit learner details, save
  - Expected: Changes saved
  - Validation: Database updated

- **TC-ADMIN-008**: Delete Learner

  - Steps: Click delete on learner, confirm
  - Expected: Learner marked as deleted or removed
  - Validation: Learner no longer visible in list

- **TC-ADMIN-009**: Export Learners

  - Steps: Click Export to Excel
  - Expected: XLSX file downloads with all learner data
  - Validation: File contains complete data, proper formatting

- **TC-ADMIN-010**: Enrolled Learners View

  - Steps: Navigate to Enrolled Learners
  - Expected: Only learners enrolled in programmes shown
  - Validation: Correct filter applied

- **TC-ADMIN-011**: Previous Learners View
  - Steps: Navigate to Previous Learners
  - Expected: Only previously active learners shown
  - Validation: Correct historical data shown

### 5.3 Employers Management

- **TC-ADMIN-012**: View All Employers

  - Steps: Navigate to /employers
  - Expected: List of all employers displayed
  - Validation: Pagination works

- **TC-ADMIN-013**: Filter Employers by Status

  - Steps: Click status filter (Pending, Active, Rejected)
  - Expected: Employers filtered
  - Validation: Correct employers shown

- **TC-ADMIN-014**: View Employer Details

  - Steps: Click View on employer
  - Expected: Employer profile and details displayed
  - Validation: Company information, admins, programmes shown

- **TC-ADMIN-015**: Approve Employer

  - Steps: Click Approve on pending employer
  - Expected: Employer status changed to "active"
  - Validation: Employer can now login and create windows

- **TC-ADMIN-016**: Reject Employer

  - Steps: Click Reject, add reason, submit
  - Expected: Employer rejected with reason
  - Validation: Employer notified via email

- **TC-ADMIN-017**: View Employer Programmes

  - Steps: Click on employer, view programmes section
  - Expected: All programmes for employer displayed
  - Validation: Programme list accurate

- **TC-ADMIN-018**: View Employer Programme Windows

  - Steps: View programme windows for employer
  - Expected: All windows displayed
  - Validation: Window list complete

- **TC-ADMIN-019**: View Employer Applications
  - Steps: View applications section
  - Expected: All applications to employer's windows
  - Validation: Correct count shown

### 5.4 Programmes Management

- **TC-ADMIN-020**: View All Programmes

  - Steps: Navigate to /programmes
  - Expected: List of all programmes displayed
  - Validation: All programmes visible

- **TC-ADMIN-021**: Create New Programme

  - Steps: Click Add, fill form, submit
  - Expected: Programme created
  - Validation: Appears in list

- **TC-ADMIN-022**: Edit Programme

  - Steps: Click edit, modify details, save
  - Expected: Changes saved
  - Validation: Updated details displayed

- **TC-ADMIN-023**: Delete Programme

  - Steps: Click delete, confirm
  - Expected: Programme removed (if no windows)
  - Validation: Programme deleted from database

- **TC-ADMIN-024**: Activate Programme

  - Steps: Activate a programme
  - Expected: Status changes to active
  - Validation: Employers can use it for windows

- **TC-ADMIN-025**: Deactivate Programme
  - Steps: Deactivate a programme
  - Expected: Status changes to inactive
  - Validation: Cannot be used for new windows

### 5.5 Programme Windows Approval

- **TC-ADMIN-026**: View Pending Windows

  - Steps: Filter programme windows by "Submitted" status
  - Expected: All pending windows displayed
  - Validation: List contains only submitted windows

- **TC-ADMIN-027**: Approve Programme Window

  - Steps: Click Approve on window
  - Expected: Status changes to "approved", becomes visible to learners
  - Validation: Learners can now see and apply

- **TC-ADMIN-028**: Reject Programme Window

  - Steps: Click Reject, add reason, submit
  - Expected: Window rejected with reason
  - Validation: Employer notified

- **TC-ADMIN-029**: Request Changes on Window

  - Steps: Add comment requesting changes
  - Expected: Employer notified to modify window
  - Validation: Window status reflects pending changes

- **TC-ADMIN-030**: View Window Details
  - Steps: Click on window
  - Expected: Full window details displayed
  - Validation: All information shown

### 5.6 User Management

- **TC-ADMIN-031**: View Admin Users

  - Steps: Navigate to User Management
  - Expected: List of admin users displayed
  - Validation: All admins shown with roles

- **TC-ADMIN-032**: Create New Admin User

  - Steps: Click Add Admin, fill details, submit
  - Expected: Admin user created
  - Validation: Can login with provided credentials

- **TC-ADMIN-033**: Edit Admin User

  - Steps: Edit admin details, save
  - Expected: Changes saved
  - Validation: Updated details reflected

- **TC-ADMIN-034**: Delete Admin User

  - Steps: Delete admin user, confirm
  - Expected: Admin removed
  - Validation: Cannot login with old credentials

- **TC-ADMIN-035**: Assign Admin Role

  - Steps: Assign role to admin
  - Expected: Role assigned
  - Validation: Permissions updated accordingly

- **TC-ADMIN-036**: Manage Admin Permissions
  - Steps: Modify admin permissions
  - Expected: Permissions updated
  - Validation: Access controlled accordingly

### 5.7 Admin Reports & Analytics

- **TC-ADMIN-037**: View Statistics Report

  - Steps: Navigate to Reports
  - Expected: Report statistics displayed
  - Validation: All KPIs shown correctly

- **TC-ADMIN-038**: View Analytics Data

  - Steps: View analytics section
  - Expected: Analytics charts displayed
  - Validation: Data accurate and up-to-date

- **TC-ADMIN-039**: Export Report Data

  - Steps: Click export on reports
  - Expected: CSV file downloads
  - Validation: Data complete and properly formatted

- **TC-ADMIN-040**: Filter Report Data
  - Steps: Apply date filters or other filters
  - Expected: Data filtered correctly
  - Validation: Only selected data shown

---

## 6. PROGRAMME WINDOW FEATURES

### 6.1 Window Creation & Management

- **TC-WINDOW-001**: Create Programme Window

  - Steps: Click Add Window, fill all required fields, submit
  - Expected: Window created with status "draft"
  - Validation: Window appears in list

- **TC-WINDOW-002**: Required Fields Validation

  - Steps: Try to save window without required fields
  - Expected: Validation error shown
  - Validation: Error message indicates missing fields

- **TC-WINDOW-003**: Date Range Validation

  - Steps: Set close date before open date
  - Expected: Validation error
  - Validation: "Close date must be after open date" shown

- **TC-WINDOW-004**: Window Status Workflow

  - Steps: Create window, submit for approval, approve
  - Expected: Status progresses: draft → submitted → approved
  - Validation: Status changes reflected in list

- **TC-WINDOW-005**: Edit Draft Window

  - Steps: Edit window in draft status
  - Expected: All fields editable
  - Validation: Changes saved

- **TC-WINDOW-006**: Edit Published Window

  - Steps: Try to edit published window
  - Expected: Limited editing allowed
  - Validation: Some fields locked (positions, dates)

- **TC-WINDOW-007**: Delete Window

  - Steps: Delete window in draft status
  - Expected: Window removed
  - Validation: Window deleted from system

- **TC-WINDOW-008**: Duplicate Window

  - Steps: Click Duplicate on window
  - Expected: New window created with same details
  - Validation: New window in draft status

- **TC-WINDOW-009**: Window Expiration

  - Steps: Set close date in past, view window
  - Expected: Window shows as expired
  - Validation: No new applications allowed

- **TC-WINDOW-010**: Active Windows Display
  - Steps: View active windows
  - Expected: Only non-expired windows shown
  - Validation: Correct count displayed

---

## 7. NOTIFICATIONS & COMMUNICATIONS

### 7.1 Notifications

- **TC-NOT-001**: Notification Display

  - Steps: View notification page (admin/learner)
  - Expected: List of notifications displayed
  - Validation: Unread count correct

- **TC-NOT-002**: Mark Notification as Read

  - Steps: Click notification, mark as read
  - Expected: Notification marked read
  - Validation: Unread count decreases

- **TC-NOT-003**: Notification Badges

  - Steps: View navigation bar
  - Expected: Badge shows unread count
  - Validation: Count updates in real-time

- **TC-NOT-004**: Delete Notification

  - Steps: Click delete on notification
  - Expected: Notification removed
  - Validation: Notification deleted

- **TC-NOT-005**: Clear All Notifications
  - Steps: Click "Clear All"
  - Expected: All notifications cleared
  - Validation: Empty state shown

### 7.2 Email Communications

- **TC-NOT-006**: Application Status Email

  - Steps: Submit application, check email
  - Expected: Confirmation email received
  - Validation: Email contains correct details

- **TC-NOT-007**: Approval Notification Email

  - Steps: Approve employer/window
  - Expected: Approval email sent
  - Validation: Email received with details

- **TC-NOT-008**: Rejection Email

  - Steps: Reject employer/window with reason
  - Expected: Rejection email sent
  - Validation: Email includes rejection reason

- **TC-NOT-009**: Password Reset Email
  - Steps: Request password reset
  - Expected: Reset email sent
  - Validation: Email contains valid reset link

---

## 8. DATA VALIDATION & ERROR HANDLING

### 8.1 Form Validation

- **TC-VAL-001**: Required Field Validation

  - Steps: Try to submit form with empty required field
  - Expected: Error message shown
  - Validation: Field highlighted, error text displayed

- **TC-VAL-002**: Email Format Validation

  - Steps: Enter invalid email format
  - Expected: Validation error
  - Validation: "Invalid email format" message shown

- **TC-VAL-003**: Phone Number Format

  - Steps: Enter invalid phone number
  - Expected: Validation error or auto-formatting
  - Validation: Only valid formats accepted

- **TC-VAL-004**: Date Format Validation

  - Steps: Enter invalid date
  - Expected: Date picker prevents invalid entry
  - Validation: Only valid dates selectable

- **TC-VAL-005**: Number Range Validation

  - Steps: Enter number outside valid range (e.g., positions)
  - Expected: Validation error
  - Validation: "Must be positive number" shown

- **TC-VAL-006**: Text Length Validation
  - Steps: Enter text exceeding max length
  - Expected: Input stops at max length or error shown
  - Validation: Max length enforced

### 8.2 Error Handling

- **TC-ERR-001**: API Failure Handling

  - Steps: Make request when API is down
  - Expected: Error message shown
  - Validation: "Unable to load data" message, retry option shown

- **TC-ERR-002**: Network Error Handling

  - Steps: Make request with no internet connection
  - Expected: Network error message
  - Validation: "Connection failed" message shown

- **TC-ERR-003**: 404 Not Found

  - Steps: Navigate to non-existent resource
  - Expected: 404 error page shown
  - Validation: Fallback error component displayed

- **TC-ERR-004**: 403 Unauthorized

  - Steps: Try to access resource without permission
  - Expected: 403 error, redirected to home
  - Validation: "Access denied" message shown

- **TC-ERR-005**: 500 Server Error

  - Steps: Trigger server error
  - Expected: Error message shown
  - Validation: User option to retry or go home

- **TC-ERR-006**: Timeout Error
  - Steps: Make slow request that times out
  - Expected: Timeout error message
  - Validation: "Request timeout" message shown

---

## 9. PAGINATION & DATA DISPLAY

### 9.1 Pagination Functionality

- **TC-PAGE-001**: Pagination Controls

  - Steps: View paginated list with >10 items
  - Expected: Pagination controls displayed
  - Validation: Page numbers shown, navigation works

- **TC-PAGE-002**: Page Navigation

  - Steps: Click next/previous page
  - Expected: Different data displayed
  - Validation: Correct page data shown

- **TC-PAGE-003**: Direct Page Access

  - Steps: Click specific page number
  - Expected: That page data loaded
  - Validation: Correct page displayed

- **TC-PAGE-004**: Items Per Page

  - Steps: Change items per page if supported
  - Expected: Display updates with new count
  - Validation: Correct number of items shown

- **TC-PAGE-005**: Pagination with Search

  - Steps: Search, then paginate results
  - Expected: Pagination works on filtered results
  - Validation: Correct filtered data on each page

- **TC-PAGE-006**: Pagination with Sort

  - Steps: Sort list, then paginate
  - Expected: Pagination works on sorted data
  - Validation: Data sorted correctly across pages

- **TC-PAGE-007**: Empty Pagination

  - Steps: Search with no results
  - Expected: "No results found" shown
  - Validation: No pagination controls displayed

- **TC-PAGE-008**: Pagination with Limit Parameter
  - Steps: View paginated list (employer windows, admin applictions)
  - Expected: API called with `?page=X&limit=10`
  - Validation: Correct query parameters used

### 9.2 Data Table Features

- **TC-TABLE-001**: Column Sorting

  - Steps: Click column header
  - Expected: Data sorted by that column
  - Validation: Ascending then descending on click

- **TC-TABLE-002**: Column Visibility

  - Steps: Toggle column visibility if supported
  - Expected: Columns shown/hidden
  - Validation: Selected columns displayed

- **TC-TABLE-003**: Row Selection

  - Steps: Select/deselect rows
  - Expected: Rows highlighted
  - Validation: Selection state persisted

- **TC-TABLE-004**: Bulk Actions
  - Steps: Select multiple rows, perform action
  - Expected: Action applied to all selected
  - Validation: All rows affected correctly

---

## 10. RESPONSIVE DESIGN & MOBILE

### 10.1 Mobile Responsive

- **TC-RESP-001**: Mobile View Layout

  - Steps: View on mobile device (375px width)
  - Expected: Layout adapted for mobile
  - Validation: Navigation drawer collapses, content readable

- **TC-RESP-002**: Touch Interactions

  - Steps: Use touch on mobile
  - Expected: Touch targets appropriately sized
  - Validation: Buttons, links easily tappable

- **TC-RESP-003**: Mobile Forms

  - Steps: Fill form on mobile
  - Expected: Inputs properly sized, keyboard appears
  - Validation: Form usable without zooming

- **TC-RESP-004**: Mobile Pagination

  - Steps: Paginate on mobile
  - Expected: Controls visible and usable
  - Validation: Page navigation works smoothly

- **TC-RESP-005**: Mobile Charts
  - Steps: View charts on mobile
  - Expected: Charts responsive, readable
  - Validation: Charts not truncated or overlapping

### 10.2 Tablet Responsive

- **TC-RESP-006**: Tablet View Layout

  - Steps: View on tablet (768px width)
  - Expected: Layout optimized for tablet
  - Validation: Content properly arranged

- **TC-RESP-007**: Tablet Navigation
  - Steps: Navigate on tablet
  - Expected: Navigation accessible
  - Validation: Menu items visible and usable

### 10.3 Desktop View

- **TC-RESP-008**: Desktop View Layout

  - Steps: View on desktop (1920px width)
  - Expected: Full layout displayed
  - Validation: All features visible

- **TC-RESP-009**: Multi-Monitor
  - Steps: View on ultra-wide display
  - Expected: Layout adapts appropriately
  - Validation: No horizontal scrolling

---

## 11. PERFORMANCE & OPTIMIZATION

### 11.1 Load Time

- **TC-PERF-001**: Page Load Time

  - Steps: Load major pages, measure time
  - Expected: Page loads in <3 seconds
  - Validation: Performance acceptable

- **TC-PERF-002**: Large Data Load

  - Steps: Load page with large dataset (1000+ records)
  - Expected: Page loads and functions smoothly
  - Validation: Pagination/virtualization working

- **TC-PERF-003**: Image Optimization

  - Steps: Load pages with images
  - Expected: Images load quickly
  - Validation: Optimized for web

- **TC-PERF-004**: Bundle Size
  - Steps: Check build output
  - Expected: Bundle size reasonable
  - Validation: <500KB for main bundle

### 11.2 Caching & State Management

- **TC-PERF-005**: Query Caching

  - Steps: Load same page twice
  - Expected: Second load faster, cached data used
  - Validation: API not called on second load

- **TC-PERF-006**: State Persistence

  - Steps: Refresh page
  - Expected: Filters, pagination state maintained
  - Validation: State not lost on refresh

- **TC-PERF-007**: Background Refresh
  - Steps: Leave page open, check for updates
  - Expected: Data refreshes in background
  - Validation: Latest data shown without page reload

---

## 12. SECURITY & COMPLIANCE

### 12.1 Authentication Security

- **TC-SEC-001**: Password Encryption

  - Steps: Check network traffic during password submission
  - Expected: Password transmitted over HTTPS
  - Validation: Encrypted in transit

- **TC-SEC-002**: Token Security

  - Steps: Check token storage and handling
  - Expected: Token only in secure storage
  - Validation: Not exposed in DOM, localStorage, or logs

- **TC-SEC-003**: CORS Configuration

  - Steps: Test cross-origin requests
  - Expected: Only allowed origins accepted
  - Validation: Invalid origins rejected

- **TC-SEC-004**: CSRF Protection

  - Steps: Test CSRF token validation
  - Expected: Invalid tokens rejected
  - Validation: POST/PUT/DELETE require valid CSRF token

- **TC-SEC-005**: SQL Injection Prevention
  - Steps: Enter SQL injection attempt in search
  - Expected: Treated as literal text, no injection
  - Validation: Search works as text, not SQL

### 12.2 Data Privacy

- **TC-SEC-006**: PII Protection

  - Steps: Check handling of personal information
  - Expected: Sensitive data masked in logs
  - Validation: ID numbers, SSN hidden where appropriate

- **TC-SEC-007**: File Upload Security

  - Steps: Try uploading malicious file
  - Expected: File rejected or scanned
  - Validation: Security check prevents malware upload

- **TC-SEC-008**: API Response Validation
  - Steps: Check API responses
  - Expected: No sensitive data in error messages
  - Validation: Generic error messages shown to users

### 12.3 Compliance

- **TC-SEC-009**: GDPR Compliance

  - Steps: Check data handling
  - Expected: Compliance with GDPR rules
  - Validation: User consent mechanisms, data export, deletion options

- **TC-SEC-010**: Accessibility Compliance
  - Steps: Test with screen reader
  - Expected: WCAG 2.1 AA compliance
  - Validation: All content accessible

---

## 13. NAVIGATION & ROUTING

### 13.1 Navigation Structure

- **TC-NAV-001**: Main Navigation

  - Steps: View navigation menu
  - Expected: All applicable routes shown
  - Validation: Correct items for user type

- **TC-NAV-002**: Navigation Links

  - Steps: Click navigation items
  - Expected: Correct page loaded
  - Validation: URL matches route

- **TC-NAV-003**: Breadcrumb Navigation

  - Steps: Navigate through pages, check breadcrumbs
  - Expected: Breadcrumbs show path
  - Validation: Can click back to parent pages

- **TC-NAV-004**: Back Button

  - Steps: Use browser back button
  - Expected: Previous page loaded
  - Validation: Navigation history maintained

- **TC-NAV-005**: Deep Linking
  - Steps: Bookmark deep link, open in new tab
  - Expected: Page loads directly
  - Validation: No redirect loops

### 13.2 Route Guards

- **TC-NAV-006**: Private Route Protection

  - Steps: Try accessing protected route without login
  - Expected: Redirected to login
  - Validation: Cannot access without authentication

- **TC-NAV-007**: Role-Based Route Access

  - Steps: Try accessing admin-only route as learner
  - Expected: Access denied, redirected
  - Validation: Role-based access enforced

- **TC-NAV-008**: Dynamic Route Parameters
  - Steps: Navigate to parameterized route
  - Expected: Correct resource loaded based on parameter
  - Validation: Parameter correctly used

---

## 14. THEME & STYLING

### 14.1 Theme Switching

- **TC-THEME-001**: Dark Mode Toggle

  - Steps: Click theme toggle
  - Expected: Theme switches to dark
  - Validation: All components styled correctly

- **TC-THEME-002**: Light Mode Toggle

  - Steps: Toggle back to light mode
  - Expected: Theme switches to light
  - Validation: Colors contrast properly

- **TC-THEME-003**: Theme Persistence

  - Steps: Switch theme, refresh page
  - Expected: Theme preference maintained
  - Validation: Theme stored in localStorage

- **TC-THEME-004**: Component Styling in Dark Mode

  - Steps: View all components in dark mode
  - Expected: All elements visible and readable
  - Validation: No contrast issues

- **TC-THEME-005**: Component Styling in Light Mode
  - Steps: View all components in light mode
  - Expected: All elements visible and readable
  - Validation: No contrast issues

### 14.2 Color & Accessibility

- **TC-THEME-006**: Color Contrast

  - Steps: Check color contrast ratios
  - Expected: WCAG AA minimum 4.5:1 for text
  - Validation: Accessibility standards met

- **TC-THEME-007**: Icon Visibility
  - Steps: View icons across both themes
  - Expected: Icons clearly visible in both
  - Validation: Good contrast maintained

---

## 15. EXPORT & REPORTING

### 15.1 Excel Export

- **TC-EXP-001**: Export to Excel

  - Steps: Click Export to Excel button
  - Expected: Excel file downloads
  - Validation: File contains all data

- **TC-EXP-002**: Excel Formatting

  - Steps: Open exported Excel file
  - Expected: Proper formatting applied
  - Validation: Column widths set, headers bold, wrapped text

- **TC-EXP-003**: Large Export

  - Steps: Export large dataset (1000+ rows)
  - Expected: Export completes successfully
  - Validation: All data included, file generated properly

- **TC-EXP-004**: Empty Export
  - Steps: Try exporting with no data
  - Expected: Error message or empty file
  - Validation: User informed appropriately

### 15.2 CSV Export

- **TC-EXP-005**: Export to CSV

  - Steps: Click export CSV button
  - Expected: CSV file downloads
  - Validation: File properly formatted

- **TC-EXP-006**: CSV Data Format

  - Steps: Open CSV in text editor
  - Expected: Proper delimiters, headers
  - Validation: Valid CSV format

- **TC-EXP-007**: CSV Special Characters
  - Steps: Export data with special characters
  - Expected: Characters properly escaped
  - Validation: File opens correctly in Excel

---

## 16. INTEGRATION TESTS

### 16.1 Multi-Step Workflows

- **TC-INT-001**: Complete Learner Registration & Profile Setup

  - Steps: Register → Verify Email → Complete Profile → Select Programmes
  - Expected: All steps complete successfully
  - Validation: Profile 100% complete

- **TC-INT-002**: Employer Approval & Window Creation Workflow

  - Steps: Register Employer → Approve → Create Window → Submit for Approval → Approve
  - Expected: Window approved and live
  - Validation: Learners can see and apply

- **TC-INT-003**: Application Lifecycle

  - Steps: Apply → Review → Shortlist → Final Decision → Notify
  - Expected: All steps complete, notifications sent
  - Validation: Status updates, emails received

- **TC-INT-004**: Admin Programme Management
  - Steps: Create Programme → Assign to Employer → Create Window → Approve Window
  - Expected: Programme with active window available
  - Validation: Learners can apply

### 16.2 Cross-Component Integration

- **TC-INT-005**: Profile to Application

  - Steps: Complete profile → Browse programmes → Apply
  - Expected: Application pre-filled with profile data
  - Validation: Learner info auto-populated

- **TC-INT-006**: Dashboard to Applications

  - Steps: View dashboard → Click programme → Apply
  - Expected: Seamless navigation, data retained
  - Validation: No data loss during navigation

- **TC-INT-007**: Reports to Detailed Data
  - Steps: View report → Click on data point → See details
  - Expected: Drill-down works
  - Validation: Detailed view matches summary

---

## 17. ACCESSIBILITY (WCAG 2.1 AA)

### 17.1 Screen Reader Compatibility

- **TC-A11Y-001**: Form Labels

  - Steps: Use screen reader on form
  - Expected: All form fields have associated labels
  - Validation: Labels read correctly

- **TC-A11Y-002**: Button Labels

  - Steps: Navigate buttons with screen reader
  - Expected: All buttons have descriptive labels
  - Validation: Purpose clear from label

- **TC-A11Y-003**: Table Headers

  - Steps: Navigate table with screen reader
  - Expected: Headers associated with columns
  - Validation: Data relationships clear

- **TC-A11Y-004**: Navigation Landmarks
  - Steps: Use landmark navigation in screen reader
  - Expected: Main, nav, and other landmarks present
  - Validation: Easy navigation structure

### 17.2 Keyboard Navigation

- **TC-A11Y-005**: Tab Order

  - Steps: Tab through page
  - Expected: Logical tab order
  - Validation: Forward and backward navigation smooth

- **TC-A11Y-006**: Skip Links

  - Steps: Use skip navigation if available
  - Expected: Skip to main content
  - Validation: Skip links functional

- **TC-A11Y-007**: Focus Visible

  - Steps: Tab through page
  - Expected: Focus indicator visible
  - Validation: Know which element focused

- **TC-A11Y-008**: Keyboard-Only Navigation
  - Steps: Use only keyboard (no mouse)
  - Expected: All functionality accessible
  - Validation: Can complete tasks with keyboard

### 17.3 Visual Accessibility

- **TC-A11Y-009**: Color Contrast

  - Steps: Scan page for contrast issues
  - Expected: Minimum 4.5:1 for text
  - Validation: Accessible color combinations

- **TC-A11Y-010**: Text Sizing

  - Steps: Zoom to 200%
  - Expected: Content remains readable
  - Validation: No text cutoff

- **TC-A11Y-011**: Motion & Animation
  - Steps: Check for animations
  - Expected: Animations not essential, can be disabled
  - Validation: `prefers-reduced-motion` respected

---

## 18. BROWSER COMPATIBILITY

### 18.1 Chrome/Chromium

- **TC-BROWSER-001**: Chrome Latest

  - Steps: Test on Chrome latest version
  - Expected: All features work
  - Validation: No console errors

- **TC-BROWSER-002**: Chrome Previous Version
  - Steps: Test on Chrome previous version
  - Expected: All features work
  - Validation: Backward compatibility maintained

### 18.2 Firefox

- **TC-BROWSER-003**: Firefox Latest
  - Steps: Test on Firefox latest
  - Expected: All features work
  - Validation: No console errors

### 18.3 Safari

- **TC-BROWSER-004**: Safari Latest
  - Steps: Test on Safari latest
  - Expected: All features work
  - Validation: No console errors

### 18.4 Edge

- **TC-BROWSER-005**: Edge Latest
  - Steps: Test on Edge latest
  - Expected: All features work
  - Validation: No console errors

---

## 19. REGRESSION TESTING

### 19.1 Critical Paths

- **TC-REG-001**: Login/Logout Cycle

  - Steps: Login → Logout → Login again
  - Expected: Works repeatedly without issues
  - Validation: No session conflicts

- **TC-REG-002**: Data Persistence

  - Steps: Create data → Refresh → Verify
  - Expected: Data still present
  - Validation: Database updates successful

- **TC-REG-003**: API Integration
  - Steps: Perform action requiring API call
  - Expected: API call successful
  - Validation: Data synced correctly

---

## 20. LOAD & STRESS TESTING

### 20.1 Concurrent Users

- **TC-LOAD-001**: 10 Concurrent Users

  - Steps: Simulate 10 users using application
  - Expected: Application responsive
  - Validation: No errors, <2s response time

- **TC-LOAD-002**: 50 Concurrent Users

  - Steps: Simulate 50 concurrent users
  - Expected: Application remains functional
  - Validation: Acceptable response times

- **TC-LOAD-003**: 100+ Concurrent Users
  - Steps: Simulate 100+ concurrent users
  - Expected: Graceful degradation
  - Validation: Slow response acceptable, no crashes

### 20.2 Data Volume

- **TC-LOAD-004**: Large Learner Dataset

  - Steps: Load with 10,000+ learners
  - Expected: Search/pagination works
  - Validation: Acceptable performance

- **TC-LOAD-005**: Large Application Dataset
  - Steps: Load with 100,000+ applications
  - Expected: Reports generate
  - Validation: No timeout, reasonable time

---

## Test Execution Notes

### Priority Levels

- **Critical**: Authentication, Data Integrity, Security (Must Pass)
- **High**: Core Features, User Workflows (Must Pass)
- **Medium**: Optional Features, Edge Cases (Should Pass)
- **Low**: UI Polish, Nice-to-Haves (Nice to Pass)

### Test Environment Requirements

- Browser: Chrome/Firefox/Safari latest versions
- Device: Desktop, Tablet, Mobile (iOS & Android)
- API: Test against staging/production API
- Database: Fresh test data, restored between test runs
- Network: Test with various connection speeds

### Documentation

- Log all test results with date, tester, device, browser
- Screenshot failures
- Provide reproduction steps for bugs
- Note any environmental factors affecting tests

---

**Document Version**: 1.0  
**Last Updated**: January 16, 2026  
**Created By**: QA Team  
**Status**: Active
