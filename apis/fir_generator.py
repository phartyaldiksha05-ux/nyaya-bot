from datetime import datetime

def generate_fir_draft(
    complainant_name,
    complainant_address,
    complainant_phone,
    incident_date,
    incident_time,
    incident_location,
    incident_description,
    accused_name,
    accused_description,
    witness_name,
    offence_type
):
    """Generate a proper FIR draft document"""

    # Map offence to BNS section
    OFFENCE_SECTIONS = {
        "Theft": "BNS Section 303 (Theft)",
        "Robbery": "BNS Section 309 (Robbery)",
        "Murder": "BNS Section 103 (Murder)",
        "Assault": "BNS Section 115 (Voluntarily Causing Hurt)",
        "Fraud/Cheating": "BNS Section 318 (Cheating)",
        "Domestic Violence": "BNS Section 85 (Cruelty by Husband/Relatives)",
        "Rape": "BNS Section 63 (Rape)",
        "Dowry Harassment": "BNS Section 80 (Dowry Death) / Section 85",
        "Kidnapping": "BNS Section 137 (Kidnapping)",
        "Cybercrime": "BNS Section 318 (Cheating) / IT Act",
        "Other": "To be determined by investigating officer"
    }

    section = OFFENCE_SECTIONS.get(offence_type, "To be determined")
    current_date = datetime.now().strftime("%d/%m/%Y")
    current_time = datetime.now().strftime("%H:%M")

    fir_draft = f"""
================================================================================
                    FIRST INFORMATION REPORT (FIR)
                    (Under Section 173 BNSS 2023)
================================================================================

FIR No.    : _____________ (To be filled by Police)
Date       : {current_date}
Time       : {current_time}
Police Station : _____________

================================================================================
                         PART A - COMPLAINANT DETAILS
================================================================================

1. Name of Complainant   : {complainant_name}

2. Address               : {complainant_address}

3. Contact Number        : {complainant_phone}

================================================================================
                         PART B - INCIDENT DETAILS
================================================================================

4. Date of Incident      : {incident_date}

5. Time of Incident      : {incident_time}

6. Place of Incident     : {incident_location}

7. Nature of Offence     : {offence_type}

8. Applicable Section    : {section}

================================================================================
                      PART C - DESCRIPTION OF INCIDENT
================================================================================

9. Description of Incident:

{incident_description}

================================================================================
                         PART D - ACCUSED DETAILS
================================================================================

10. Name of Accused      : {accused_name if accused_name else "Unknown"}

11. Description of Accused: {accused_description if accused_description else "Not Available"}

================================================================================
                         PART E - WITNESS DETAILS
================================================================================

12. Name of Witness      : {witness_name if witness_name else "None"}

================================================================================
                         PART F - DECLARATION
================================================================================

I, {complainant_name}, hereby declare that the information given above
is true and correct to the best of my knowledge and belief.
I am aware that giving false information is a punishable offence
under BNS Section 219.

Signature of Complainant: _____________

Name                    : {complainant_name}

Date                    : {current_date}

================================================================================
                         FOR POLICE USE ONLY
================================================================================

Received by             : _____________
Designation             : _____________
Date & Time Received    : _____________
Action Taken            : _____________

================================================================================
                    YOUR RIGHTS UNDER BNSS 2023
================================================================================

✅ You have the RIGHT to get a FREE copy of this FIR immediately.
✅ Police CANNOT refuse to register this FIR.
✅ If refused, complain to Superintendent of Police.
✅ You can also approach the Magistrate directly.
✅ Emergency Number: 100 | National Emergency: 112

================================================================================
                         END OF FIR DRAFT
================================================================================
    """
    return fir_draft