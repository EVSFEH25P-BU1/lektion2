---
author: Lektion 2
date: MMMM dd, YYYY
paging: "%d / %d"
---

# Lektion 2

```javascript
greet("God dag!");
```

## Dagens agenda

1. Frågor och repetition
2. Fortsättning JavaScript
   - Prompt
   - Funktioner
   - Arrow funktioner
   - Moduler
   - Array funktioner: map, filter m.m
   - Todo projekt
3. Övning med handledning

---

# Fråga

1. Hur arbetar man med prompts i terminalen i VS Code? Exempelvis om jag vill öva på att ta in uppgifter från användaren. Dvs inte hårdkoda. Eller måste man vara i webbläsaren för att göra prompts?
2. Ska vi använda readline för att ta emot data från användare för inlämningsuppgiften? Tänkte på att det är promt()som används i övningsuppgifterna

# Svar

Det finns flera sätt. Jag tänkte visa readline-sync idag för att det är en av de enklare sätten.

---

# Fråga

Kan du gå igenom hur vi gör alla kommandon och öppnar upp/gör nya projekt via terminalen? Jag glömmer hela tiden och får ofta felmeddelanden.

# Svar

```bash
# Steg 1: navigera till en valfri mapp att lägga projekt i
cd path/to/dir

# Steg 2: skapa en mapp (kan också göras genom file-explorer)
mkdir project-name

# Steg 3: navigera in i mapp
cd project-name

# Steg 4: skapa Node.js projekt
npm init -y

# Steg 5: skriv och och kör kod
node main.js
```

---

# Fråga

Behöver en programmerare kunna alla programmeringsspråk eller finns det vissa språk som är särskilt viktiga på den svenska arbetsmarknaden?

# Svar

Allt är beroende på vad vill jobba med. En frontendutvecklare behöver egentligen endast HTML, CSS och JavaScript, men det hjälper att kunna andra också.

Populära språk på arbetsmarknaden:
- HTML, CSS & JavaScript
- TypeScript
- React, Angular, Vue (frontend ramverk)
- Java
- C#
- Python
