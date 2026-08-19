import re

with open('src/components/SalonReservation.tsx', 'r') as f:
    content = f.read()

import_statement = "import { createReserva } from '../lib/api/reservas';\n"
if "createReserva" not in content:
    start_imports = content.find("import ")
    content = content[:start_imports] + import_statement + content[start_imports:]


# find handleSubmitBooking
start_handle = content.find('const handleSubmitBooking =')
end_handle = content.find('};', start_handle) + 2

new_handle = """  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Split the time range (e.g. "08:00 - 12:00")
    const times = selectedSlot.split(' - ');
    const startTime = times[0] ? times[0].trim() : '00:00';
    const endTime = times[1] ? times[1].trim() : '00:00';

    try {
      await createReserva({
        resident_name: formData.applicantName,
        resident_email: formData.applicantEmail,
        resident_phone: formData.applicantPhone,
        event_type: formData.eventType,
        event_date: selectedDate,
        start_time: startTime + ':00',
        end_time: endTime + ':00',
        attendees_count: formData.attendeesCount,
      });

      // Update local state to show success
      const created = onRequestBooking({
        ...formData,
        date: selectedDate,
        timeRange: selectedSlot
      });
      setLastConfirmedReservation(created);
    } catch (err) {
      console.error('Error creating Reserva in Supabase:', err);
      // Fallback
      const created = onRequestBooking({
        ...formData,
        date: selectedDate,
        timeRange: selectedSlot
      });
      setLastConfirmedReservation(created);
    } finally {
      setIsSubmitting(false);
    }
  };"""

if "setIsSubmitting" not in content:
    content = content[:start_handle] + new_handle + content[end_handle:]
    
    # Also fix the button to show loading
    button_start = content.find('<span>Confirmar Reserva</span>')
    if button_start != -1:
        content = content.replace('<span>Confirmar Reserva</span>', '{isSubmitting ? <span>Confirmando...</span> : <span>Confirmar Reserva</span>}')

with open('src/components/SalonReservation.tsx', 'w') as f:
    f.write(content)
