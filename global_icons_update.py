import os
import re

replacements = {
    "import { Building2": "import { Landmark",
    ", Building2": ", Landmark",
    "Building2,": "Landmark,",
    "icon: Building2": "icon: Landmark",
    "<Building2 ": "<Landmark ",
    
    "import { FileText": "import { ScrollText",
    ", FileText": ", ScrollText",
    "FileText,": "ScrollText,",
    "icon: FileText": "icon: ScrollText",
    "<FileText ": "<ScrollText ",

    "import { Users": "import { UsersRound",
    ", Users": ", UsersRound",
    "Users,": "UsersRound,",
    "icon: Users": "icon: UsersRound",
    "<Users ": "<UsersRound ",
    
    "import { User": "import { UserRound",
    ", User": ", UserRound",
    "User,": "UserRound,",
    "icon: User": "icon: UserRound",
    "<User ": "<UserRound ",
    
    "import { Calendar": "import { CalendarCheck",
    ", Calendar": ", CalendarCheck",
    "Calendar,": "CalendarCheck,",
    "icon: Calendar": "icon: CalendarCheck",
    "<Calendar ": "<CalendarCheck ",
    
    "import { MapPin": "import { MapPinned",
    ", MapPin": ", MapPinned",
    "MapPin,": "MapPinned,",
    "icon: MapPin": "icon: MapPinned",
    "<MapPin ": "<MapPinned ",
    
    "import { Image as ImageIcon": "import { Images",
    ", Image as ImageIcon": ", Images",
    "Image as ImageIcon,": "Images,",
    "icon: ImageIcon": "icon: Images",
    "<ImageIcon ": "<Images ",
    
    "import { MessageSquare": "import { ClipboardList",
    ", MessageSquare": ", ClipboardList",
    "MessageSquare,": "ClipboardList,",
    "icon: MessageSquare": "icon: ClipboardList",
    "<MessageSquare ": "<ClipboardList ",
    
    "import { TreePine": "import { TreeDeciduous",
    ", TreePine": ", TreeDeciduous",
    "TreePine,": "TreeDeciduous,",
    "icon: TreePine": "icon: TreeDeciduous",
    "<TreePine ": "<TreeDeciduous ",
    
    "import { ShieldCheck": "import { ShieldAlert",
    ", ShieldCheck": ", ShieldAlert",
    "ShieldCheck,": "ShieldAlert,",
    "icon: ShieldCheck": "icon: ShieldAlert",
    "<ShieldCheck ": "<ShieldAlert "
}

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original = content
    for old, new in replacements.items():
        content = content.replace(old, new)
        
    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)

for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            process_file(os.path.join(root, file))

