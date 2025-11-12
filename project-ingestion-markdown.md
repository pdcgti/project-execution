# Project Ingestion Methods

## Overview
Four distinct pathways for creating projects on the GTI platform, each with different levels of automation and user involvement.

---

## Ingestion Methods

### Method 1: Direct Platform Creation
**Actor:** Client User  
**Automation Level:** Manual  
**Description:** User logs into platform and uses project creation workflow

#### Process Flow:
1. User logs into GTI platform
2. Navigates to project creation workflow
3. Completes project form with required details
4. Submits project

#### Characteristics:
- Most common for self-service clients
- User has full control over project details
- Immediate visibility into project status
- Requires client training on platform

---

### Method 2: Email to Support
**Actor:** Client User → GTI Representative  
**Automation Level:** Semi-automated  
**Description:** User emails support@ which creates Freshdesk ticket; GTI rep creates project on client's behalf

#### Process Flow:
1. User emails support@gtintel.io
2. Email automatically forwarded to Freshdesk
3. Freshdesk ticket created automatically
4. GTI client representative reviews ticket
5. Rep logs into designated client account (e.g., "D008 Operations")
6. Rep creates project on behalf of client

#### Characteristics:
- Common for clients who prefer email communication
- Requires manual interpretation and data entry by GTI rep
- Potential for errors in translating email to project requirements
- Additional handoff step before project enters workflow

#### Client Account Details:
- Use client-specific account (e.g., "support+d008@gtintel.io")
- Account credentials stored in 1Password
- Ensures proper billing and team association

---

### Method 3: API Integration
**Actor:** Client System  
**Automation Level:** Fully automated  
**Description:** Technical users create predefined project types via API call

#### Process Flow:
1. Client system makes API call to GTI endpoint
2. API validates request and credentials
3. Project auto-created from predefined template
4. Confirmation returned to client system

#### Characteristics:
- Zero manual intervention required
- Only works for predefined project types
- Requires technical implementation by client
- Fastest time-to-creation
- Best for high-volume, repeatable project types

#### Technical Requirements:
- Client must be technically capable
- API credentials and documentation required
- Template must be pre-configured
- Rate limiting and error handling in place

---

### Method 4: Platform Escalation
**Actor:** Client User (Other Platform)  
**Automation Level:** Automated  
**Description:** User escalates from separate GTI platform; button press creates project

#### Process Flow:
1. User working in separate GTI platform
2. Identifies need for escalation to main platform
3. Presses escalation button
4. Project automatically created on main platform with context

#### Characteristics:
- Seamless cross-platform workflow
- Context automatically transferred
- No duplicate data entry
- User remains in familiar interface

---

## Common Endpoint

### All Methods Converge To:
**Project Created on Platform** → Notification to #cx-project-updates Slack channel → CX Lead acknowledges → Standard workflow begins

---

## Analysis & Insights

### Automation Breakdown
- **Fully Automated:** 50% (Methods 3, 4)
- **Semi-Automated:** 25% (Method 2)
- **Manual:** 25% (Method 1)

### Key Observations

#### Strengths:
- Multiple ingestion points accommodate different client preferences
- API and escalation methods eliminate manual data entry
- Centralized notification ensures no projects slip through

#### Weaknesses:
- Method 2 requires manual interpretation and data entry
- No unified tracking across ingestion methods
- Potential inconsistency in how projects are structured depending on method
- Email-based ingestion prone to errors and delays

---

## Optimization Opportunities

### Short-Term Improvements:
1. **Email parsing automation**
   - Implement NLP to extract project details from support emails
   - Auto-populate project forms with extracted data
   - Flag for GTI rep review rather than full manual entry

2. **Ingestion analytics dashboard**
   - Track projects by creation method
   - Monitor time-to-acknowledgment by method
   - Identify error rates and bottlenecks

3. **Standardized client accounts**
   - Template for creating client operation accounts
   - Auto-configuration of billing and team settings
   - Reduced setup time for Method 2

### Medium-Term Improvements:
1. **Smart template suggestion**
   - AI-powered template recommendation based on:
     - Client history
     - Project description keywords
     - Subject matter
   - Reduce time in "Analyze Scope" phase

2. **Unified ingestion API**
   - Single backend endpoint for all methods
   - Consistent validation and error handling
   - Easier to add new ingestion methods

3. **Enhanced Freshdesk integration**
   - Pre-structured email templates for clients
   - Automated field extraction from structured emails
   - One-click project creation from ticket

### Long-Term Improvements:
1. **Self-service escalation**
   - Allow Method 2 clients to graduate to Method 1
   - Progressive training and onboarding
   - Reduce GTI rep workload

2. **Predictive project creation**
   - For recurring clients, suggest project creation based on patterns
   - Auto-draft projects for approval
   - Seasonal/periodic project templates

---

## Key Metrics to Track

### Volume Metrics:
- Projects created by method (count, %)
- Method distribution by client type
- Trend analysis over time

### Quality Metrics:
- Error rate by ingestion method
- Projects requiring scope clarification by method
- Template mismatch rate

### Efficiency Metrics:
- Time from project creation to acknowledgment
- Time from email receipt to project creation (Method 2)
- API success rate and response time (Method 3)

### Business Impact:
- Cost per project by ingestion method
- Client satisfaction by preferred method
- Scalability constraints per method

---

## Client-Specific Considerations

### Clients Using Method 2 (Email/Manual Creation):
- GDM (Google Deepmind)
- Nichols
- AkzoNobel
- Others as documented in client-specific processes

### Clients Using Method 3 (API):
- Technical clients with integration capabilities
- High-volume, standardized project types
- Documented in API integration list

### Clients Using Method 4 (Platform Escalation):
- Users of complementary GTI platform
- Specific escalation workflows documented

---

## Integration with Main Workflow

After project ingestion via any method:
1. ✅ Project exists on platform
2. ✅ Notification sent to #cx-project-updates
3. → **CX Lead acknowledges (👀 emoji)**
4. → **Main project management workflow begins** (see Project Management Workflow document)