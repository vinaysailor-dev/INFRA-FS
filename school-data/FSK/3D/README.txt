SKETCHUP MODEL VIEWER - WEBSITE FOLDER

Pehle ZIP ko extract karo.

A) GITHUB PAGES
1. github.com par nayi repository banao.
2. GitHub Desktop se is folder ki SAARI files repository me daalo, Commit aur Push karo.
   (Website upload ek baar me sirf 100 files leta hai, isliye GitHub Desktop behtar hai.)
3. Repository > Settings > Pages > Deploy from a branch > main, / (root) > Save.
4. Thodi der baad link milega: https://USERNAME.github.io/REPOSITORY/
Dhyan: GitHub Pages ki site public hoti hai. Site 1 GB se chhoti rakho.

B) APNE COMPUTER / LOCAL SERVER SE (Python chahiye)
Windows: "Start Server (Windows).bat" par double click.
Mac: "Start Server (Mac).command" kholo.
Ya terminal me: python serve.py
Dhyan: server chalu rehne tak same network ke log bhi ye folder dekh sakte hain.

C) KISI WEB SERVER PAR
Poora folder web root me copy karo. Koi database ya backend nahi chahiye.

index.html ko seedha double click karne se models load NAHI honge.

Kisi ek model ka link: .../?model=FOLDERNAME
