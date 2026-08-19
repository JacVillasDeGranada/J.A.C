import re

with open('src/components/AdminDashboardModal.tsx', 'r') as f:
    content = f.read()

# Imports
content = content.replace(
    "import { Comercio, SalonReservation, PQRS, CommunityNews, TransparencyDocument, GalleryItem, AuditLog, SiteConfig, HomeConfig, AboutConfig, ServicesConfig, ContactConfig, LocationConfig } from '../types';",
    "import { Course, Comercio, SalonReservation, PQRS, CommunityNews, TransparencyDocument, GalleryItem, AuditLog, SiteConfig, HomeConfig, AboutConfig, ServicesConfig, ContactConfig, LocationConfig } from '../types';"
)

# Props
props_to_insert = """  coursesList?: Course[];
  onCreateCourse?: (course: Omit<Course, 'id'>) => void;
  onEditCourse?: (course: Course) => void;
  onDeleteCourse?: (id: string) => void;
"""
content = content.replace(
    "  onClearAuditLogs: () => void;\n}",
    "  onClearAuditLogs: () => void;\n" + props_to_insert + "}"
)

# Component destructuring
destruct_to_insert = """  coursesList = [],
  onCreateCourse,
  onEditCourse,
  onDeleteCourse,
"""
content = content.replace(
    "  onClearAuditLogs\n}) => {",
    "  onClearAuditLogs,\n" + destruct_to_insert + "}) => {"
)

# Active tab type
content = content.replace(
    "  const [activeTab, setActiveTab] = useState<'overview' | 'comercios' | 'reservations' | 'pqrs' | 'news' | 'transparency' | 'gallery' | 'site' | 'audit'>('overview');",
    "  const [activeTab, setActiveTab] = useState<'overview' | 'comercios' | 'reservations' | 'pqrs' | 'news' | 'transparency' | 'gallery' | 'site' | 'audit' | 'courses'>('overview');"
)

with open('src/components/AdminDashboardModal.tsx', 'w') as f:
    f.write(content)
