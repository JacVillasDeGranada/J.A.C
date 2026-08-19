import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

handlers_to_add = """
  const handleCourseSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      schedule: formData.get('schedule') as string,
      rate: formData.get('rate') as string,
      contactNumber: formData.get('contactNumber') as string,
      imageUrl: formData.get('imageUrl') as string,
      isActive: formData.get('isActive') === 'on'
    };

    if (editingCourse && onEditCourse) {
      onEditCourse({ ...editingCourse, ...data });
      setEditingCourse(null);
    } else if (onCreateCourse) {
      onCreateCourse(data);
    }
    e.currentTarget.reset();
  };
"""

content = content.replace(
    "  // --- GALLERY CREATOR / EDITOR ---",
    handlers_to_add + "\n  // --- GALLERY CREATOR / EDITOR ---"
)

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)
