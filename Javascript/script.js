  //////////////////  Acordeon-01

  function setMaxHeight(el) {
    if (!el) return;
    el.style.maxHeight = 'none';
    const h = el.scrollHeight;
    el.style.maxHeight = h + 'px';
  }
  function bubbleHeights(fromEl) {
    let p = fromEl.parentElement;
    while (p) {
      if (p.classList?.contains('accordion-content')) {
        const header = p.previousElementSibling;
        if (header && header.classList.contains('accordion-header') && header.classList.contains('active')) {
          setMaxHeight(p);
        }
      }
      p = p.parentElement;
    }
  }
  document.querySelectorAll('.accordion-header').forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      const opening = !btn.classList.contains('active');
  
      btn.classList.toggle('active');
  
      if (opening) {
        setMaxHeight(content);
        bubbleHeights(content);
      } else {
        content.style.maxHeight = null;
        bubbleHeights(content);
      }
    });
  });
  const ro = new ResizeObserver(entries => {
    for (const entry of entries) {
      const el = entry.target;
      const header = el.previousElementSibling;
      if (header && header.classList.contains('accordion-header') && header.classList.contains('active')) {
        setMaxHeight(el);
        bubbleHeights(el);
      }
    }
  });
  document.querySelectorAll('.accordion-content').forEach(c => ro.observe(c));
  window.addEventListener('resize', () => {
    document.querySelectorAll('.accordion-header.active + .accordion-content')
      .forEach(setMaxHeight);
  });



  ////////////////// PLANTIlla

  const slots = document.querySelectorAll(".slot");
  let dragged = null;

  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("dragstart", e => {
      dragged = card;
      setTimeout(() => card.style.display = "none", 0);
    });

    card.addEventListener("dragend", e => {
      dragged.style.display = "flex";
      dragged = null;
    });
  });

  slots.forEach(slot => {
    slot.addEventListener("dragover", e => {
      e.preventDefault();
      slot.classList.add("over");
    });

    slot.addEventListener("dragleave", e => {
      slot.classList.remove("over");
    });

    slot.addEventListener("drop", e => {
      slot.classList.remove("over");
      if (slot.firstChild) {
        // Intercambiar cartas si ya hay una en el slot
        let temp = slot.firstChild;
        let parentDragged = dragged.parentNode;
        slot.replaceChild(dragged, temp);
        parentDragged.appendChild(temp);
      } else {
        slot.appendChild(dragged);
      }
    });
  });



//////////////////////////////////////////


const associations = [
  {
    name: "UEFA",
    img: "https://i.postimg.cc/XJZx0mFw/uefa.png",
    countries: [
      {
        name: "España",
        img: "https://i.postimg.cc/ZYBDkBF1/espa-a.png",
        clubs: [
          { name: "Athletic Club", img: "https://i.ibb.co/bMsFNRp5/espa-a-athetic.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/athletic.html" },
          { name: "Atletico Madrid", img: "https://i.ibb.co/39495Tzb/espa-a-atleticomadrid.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/atletico-madrid.html" },
          { name: "Barcelona", img: "https://i.ibb.co/gZKPbQBr/espa-a-barcelona.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/barcelona.html" },
          { name: "Celta de Vigo", img: "https://i.ibb.co/gFvhyVQ8/espa-a-celtavigo.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/celta-vigo.html" },
          { name: "Deportivo Alavés", img: "https://i.ibb.co/r2tC6Ssf/espa-a-deportivoalaves.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/deportivo-alaves.html" },
          { name: "Espanyol", img: "https://i.ibb.co/0pJkX4ht/espa-a-espanyol.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/espanyol.html" },
          { name: "Getafe", img: "https://i.ibb.co/N6dtXmLh/espa-a-getafe.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/getafe.html" },
          { name: "Girona", img: "https://i.ibb.co/G4Fp0Q3r/espa-a-girona.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/girona.html" },
          { name: "Mallorca", img: "https://i.ibb.co/qMWh0Znm/espa-a-mallorca.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/mallorca.html" },
          { name: "Osasuna", img: "https://i.ibb.co/9kq6mbLB/espa-a-osasuna.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/osasuna.html" },
          { name: "Rayo Vallecano", img: "https://i.ibb.co/qLRz1G5w/espa-a-rayovallecano.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/rayo-vallecano.html" },
          { name: "Real Betis", img: "https://i.ibb.co/BHkHYp7R/espa-a-realbetis.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/real-betis.html" },
          { name: "Real Madrid", img: "https://i.ibb.co/7JCgfybT/espa-a-realmadrid.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/real-madrid.html" },
          { name: "Real Sociedad", img: "https://i.ibb.co/JW3XQzh3/espa-a-realsociedad.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/real-sociedad.html" },
          { name: "Sevilla", img: "https://i.ibb.co/YTt90xKH/espa-a-sevilla.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/sevilla.html" },
          { name: "Valencia", img: "https://i.ibb.co/QjKYHRZj/espa-a-valencia.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/valencia.html" },
          { name: "Villareal", img: "https://i.ibb.co/qL82H8VH/espa-a-villareal.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/villareal.html" }
        ]
      },
      {
        name: "Alemania",
        img: "https://i.ibb.co/Wy2M3KK/alemania.png",
        clubs: [
          { name: "Augsburg", img: "https://i.ibb.co/Cpt0FMHv/alemania-augsburgo.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/augsburg.html" },
          { name: "Bayer Leverkusen", img: "https://i.ibb.co/RpnZ6cXJ/alemania-bayerleverkusen.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/bayer_leverkusen.html" },
          { name: "Bayern Munich", img: "https://i.ibb.co/gMYpV2N1/alemania-bayernmunich.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/bayern_munich.html" },
          { name: "B. Monchengladbach", img: "https://i.ibb.co/wrQ64FMg/alemania-borussiamonchengladbach.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/b_monchengladbach.html" },
          { name: "Borussia Dortmund", img: "https://i.ibb.co/N6sFrPZP/alemania-bvb.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/borussia_dortmund.html" },
          { name: "Colonia", img: "https://i.ibb.co/zhfG1sVm/alemania-colonia.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/colonia.html" },
          { name: "Eintracht Fráncfort", img: "https://i.ibb.co/wNQHF1t5/alemania-eintrachtfrankfurt.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/eintracht_francfort.html" },
          { name: "Friburgo", img: "https://i.ibb.co/fdGfPVRr/alemania-friburgo.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/friburgo.html" },
          { name: "Hertha Berlin", img: "https://i.ibb.co/wr3byY88/alemania-herthaberlin.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/hertha-berlin.html" },
          { name: "Hoffenheim", img: "https://i.ibb.co/qLjhhspg/alemania-hoffenheim.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/hoffenheim.html" },
          { name: "Mainz 05", img: "https://i.ibb.co/MDcNxMCr/alemania-mainz05.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/mainz-05.html" },
          { name: "RB Leipzig", img: "https://i.ibb.co/tTgvm3Rr/alemania-leipzig.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/leipzig.html" },
          { name: "Stuttgart", img: "https://i.ibb.co/wZ7KfPnR/alemania-stuttgart.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/stuttgart.html" },
          { name: "Union Berlin", img: "https://i.ibb.co/79fPjbN/alemania-unionberlin.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/union-berlin.html" },
          { name: "Weder Bremen", img: "https://i.ibb.co/2YW8rvby/alemania-wederbremen.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/weder-bremen.html" },
          { name: "Wolfburgo", img: "https://i.ibb.co/B2RxXp91/alemania-wolfburgo.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/wolfburgo.html" }
        ]
      },
      {
        name: "Inglaterra",
        img: "https://i.ibb.co/hgyGCpW/inglaterra.png",
        clubs: [
          { name: "Arsenal", img: "https://i.ibb.co/Xcj0ynZ/inglaterrra-arsenal.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/arsenal.html" },
          { name: "Aston Villa", img: "https://i.ibb.co/B2kgdF6M/inglaterrra-astonvilla.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/aston-villa.html" },
          { name: "Bournemouth", img: "https://i.ibb.co/TBNKcpZd/inglaterrra-bournemouth.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/bournemouth.html" },
          { name: "Brentford", img: "https://i.ibb.co/9kK7knJS/inglaterrra-brentford.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/brentford.html" },
          { name: "Brighton & Hove", img: "https://i.ibb.co/4nPR3tQB/inglaterrra-brighton-hove.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/brighton-hove.html" },
          { name: "Chelsea", img: "https://i.ibb.co/G4dS6hfw/inglaterrra-chelsea.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/chelsea.html" },
          { name: "Crystal Palace", img: "https://i.ibb.co/NnSjqF0B/inglaterrra-crystalpalace.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/crystal-palace.html" },
          { name: "Everton", img: "https://i.ibb.co/m5YgjY7X/inglaterrra-everton.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/everton.html" },
          { name: "Fulham", img: "https://i.ibb.co/8gqCD6cQ/inglaterrra-fulham.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/fulham.html" },
          { name: "Leeds United", img: "https://i.ibb.co/rN0XV9m/inglaterrra-leedsunited.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/leeds-united.html" },
          { name: "Leicester City", img: "https://i.ibb.co/DPrTZyXW/inglaterrra-leicestercity.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/leicester-city.html" },
          { name: "Liverpool", img: "https://i.ibb.co/8nQW4RHg/inglaterrra-liverpool.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/liverpool.html" },
          { name: "Manchester City", img: "https://i.ibb.co/Jw8DbHs3/inglaterrra-manchestercity.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/manchester-city.html" },
          { name: "Manchester United", img: "https://i.ibb.co/GfLqFB3J/inglaterrra-manchesterunited.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/manchester-united.html" },
          { name: "Newcastle United", img: "https://i.ibb.co/FLPVdhxJ/inglaterrra-newcastle.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/newcastle-united.html" },
          { name: "Nottingham Forest", img: "https://i.ibb.co/Y7DzNdsf/inglaterrra-nottinghamforest.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/nottingham-forest.html" },
          { name: "Tottenham Hotspur", img: "https://i.ibb.co/B21Qpw5D/inglaterrra-tothenham.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/tottenham.html" },
          { name: "Southampton ", img: "https://i.ibb.co/QjNJdZFg/inglaterrra-southampton.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/southampton.html" },
          { name: "West Ham United", img: "https://i.ibb.co/kgKFXj5R/inglaterrra-westham.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/west-ham.html" },
          { name: "Watford", img: "https://i.ibb.co/DH2xcwgf/inglaterrra-watford.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/watford.html" },
          { name: "Wolverhampton", img: "https://i.ibb.co/SwmVX0ct/inglaterrra-wolverhampton.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/wolverhampton.html" }
        ]
      },
      {
        name: "Francia",
        img: "https://i.ibb.co/TrmRWdh/francia.png",
        clubs: [
          { name: "R.C. Lens", img: "https://i.ibb.co/HT7RHQrk/francia-lens.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/lens.html" },
          { name: "F. C. Metz ", img: "https://i.ibb.co/My7tkySt/francia-metz.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/metz.html" },
          { name: "OGC Lille", img: "https://i.ibb.co/N6CWh1st/francia-lille.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/lille.html" },
          { name: "A.S. Monaco", img: "https://i.ibb.co/RGnSKQvX/francia-monaco.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/monaco.html" },
          { name: "OGC Niza", img: "https://i.ibb.co/xkB94nN/francia-niza.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/niza.html" },
          { name: "Olympique Lyon", img: "https://i.ibb.co/67kgz6vy/francia-olympiquelyon.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/olympique-lyon.html" },
          { name: "Olympique Marsella", img: "https://i.ibb.co/CK2TBSps/francia-olympiquemarsella.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/olympique-marsella.html" },
          { name: "Paris Saint-Germain", img: "https://i.ibb.co/sp4WsNNz/francia-psg.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/paris-saint-germain.html" },
          { name: "Stade Brestois", img: "https://i.ibb.co/1JZ5zdj1/francia-stadebrest.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/stade-brest.html" },
          { name: "Stade Reims", img: "https://i.ibb.co/NgrJjG50/francia-stadereims.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/stade-reims.html" },
          { name: "Stade Rennes", img: "https://i.ibb.co/hRBZSGLL/francia-staderennais.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/stade-rennes.html" },
          { name: "Toulose", img: "https://i.ibb.co/BHJ5wSwL/francia-toulose.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/toulose.html" },
          { name: "Saint-Etinne", img: "https://i.ibb.co/hFyzSzNN/francia-saintetienne.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/saint-etienne.html" },
          { name: "Nantes", img: "https://i.ibb.co/QjzN4bvg/francia-nantes.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/nantes.html" }
        ]
      },
      {
        name: "Italia",
        img: "https://i.ibb.co/SKBR1Hj/italia.png",
        clubs: [
          { name: "Atalanta", img: "https://i.ibb.co/VcFmKPNs/italia-atalanta.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/atalanta.html" },
          { name: "Bologna ", img: "https://i.ibb.co/jpk4NSn/italia-bologna.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/bologna.html" },
          { name: "Cagliari", img: "https://i.ibb.co/21ZsNPyQ/italia-cagliari.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/cagliari.html" },
          { name: "Fiorentina", img: "https://i.ibb.co/dw1SqcSM/italia-fiorentin.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/fiorentina.html" },
          { name: "Genoa", img: "https://i.ibb.co/GvJVt609/italia-genoa.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/genoa.html" },
          { name: "Inter", img: "https://i.ibb.co/mCVfkB2s/italia-inter.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/inter.html" },
          { name: "Juventus", img: "https://i.ibb.co/KHWCB0F/italia-juventus.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/juventus.html" },
          { name: "Lazio", img: "https://i.ibb.co/GvnMn4GR/italia-lazio.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/lazio.html" },
          { name: "A.C. Milán", img: "https://i.ibb.co/tT88Wh9G/italia-milan.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/milan.html" },
          { name: "Napoli", img: "https://i.ibb.co/kgK3xjQG/italia-napoli.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/napoli.html" },
          { name: "A.S. Roma", img: "https://i.ibb.co/RG4VHSsP/italia-roma.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/roma.html" },
          { name: "Sassuolo", img: "https://i.ibb.co/pkdb2V7/italia-sassuolo.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/sassuolo.html" },
          { name: "Sampdoria", img: "https://i.ibb.co/wNjC9b1G/italia-sampdoria.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/sampdoria.html" },
          { name: "Udinese", img: "https://i.ibb.co/YTYMFPnW/italia-udinese.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/udinese.html" },
          { name: "Torino", img: "https://i.ibb.co/TxKJtk7w/italia-torino.png", link: "https://grafizmultiweb.github.io/grafizfutbol-clubes-1/torino.html" }
        ]
      },
      {
        name: "Potugal",
        img: "https://i.ibb.co/bdV55fS/portugal.png",
        clubs: [
          { name: "Benfica", img: "https://i.ibb.co/gZVM5r1T/portugal-benfica.png", link: "https://liverpoolfc.com" },
          { name: "Porto", img: "https://i.ibb.co/99q87stL/portugal-porto.png", link: "https://liverpoolfc.com" },
          { name: "Sporting Portugal", img: "https://i.ibb.co/mV2XBtdn/portugal-sportinglisboa.png", link: "https://liverpoolfc.com" }
        ]
      },
      {
        name: "Holanda",
        img: "https://i.ibb.co/D7HHQt0/holanda.png",
        clubs: [
          { name: "Ajax", img: "https://i.ibb.co/93s10zwk/holanda-ajax.png", link: "https://liverpoolfc.com" },
          { name: "PSV", img: "https://i.ibb.co/W4sXQKFN/holanda-psv.png", link: "https://liverpoolfc.com" },
          { name: "Feyenoord", img: "https://i.ibb.co/6RbqVh8j/holanda-feyenoord.png", link: "https://liverpoolfc.com" }
        ]
      },
      {
        name: "Turquia",
        img: "https://i.ibb.co/2gHGjq0/turquia.png",
        clubs: [
          { name: "Besiktas", img: "https://i.ibb.co/wFr7NYdy/turquia-besiktas.png", link: "https://liverpoolfc.com" },
          { name: "Fenerbahce", img: "https://i.ibb.co/CKPbLfGR/turquia-fenerbahce.png", link: "https://liverpoolfc.com" },
          { name: "Galatasaray", img: "https://i.ibb.co/5W1WwXTq/turquia-galatasaray-22.png", link: "https://liverpoolfc.com" }
        ]
      },
      {
        name: "Rusia",
        img: "https://i.ibb.co/KVY2BY0/rusia.png",
        clubs: [
          { name: "CSKA Moscú", img: "https://i.ibb.co/fd0BsqVK/rusia-uckamoscu.png", link: "https://liverpoolfc.com" },
          { name: "Krasnodar", img: "https://i.ibb.co/0j8yVx7X/rusia-krasnodar.png", link: "https://liverpoolfc.com" },
          { name: "Lokomotiv Moscú", img: "https://i.ibb.co/vxqPrrmw/rusia-lokomotivmoscu.png", link: "https://liverpoolfc.com" },
          { name: "Spartak Moscú", img: "https://i.ibb.co/YFTn3Tns/rusia-spartakmoscu.png", link: "https://liverpoolfc.com" },
          { name: "Zenit", img: "https://i.ibb.co/ycvV5HbW/rusia-zenit.png", link: "https://liverpoolfc.com" }
        ]
      },
      {
        name: "Ucrania",
        img: "https://i.ibb.co/877v19T/ucrania.png",
        clubs: [
          { name: "Dinamo Kiev", img: "https://i.ibb.co/TMLFzZ71/ucrania-dinamokiev-22.png", link: "https://liverpoolfc.com" },
          { name: "Shajtar Donetsk", img: "https://i.ibb.co/9mNnQFP7/ucrania-shakhtardonetsk.png", link: "https://liverpoolfc.com" }
        ]
      },
      {
        name: "Belgica",
        img: "https://i.ibb.co/R4CQtyk/belgica.png",
        clubs: [
          { name: "Anderlecht", img: "https://i.ibb.co/VYPXqkvW/belgica-anderlecht.png", link: "https://liverpoolfc.com" },
          { name: "Club Brujas", img: "https://i.ibb.co/bjSmYxtQ/belgica-brujas.png", link: "https://liverpoolfc.com" },
          { name: "Genk", img: "https://i.ibb.co/v6NT3JZ3/belgica-genk.png", link: "https://liverpoolfc.com" }
        ]
      },
      {
        name: "Escosia",
        img: "https://i.ibb.co/7vbwhS5/escosia.png",
        clubs: [
          { name: "Celtic", img: "https://i.ibb.co/0jb1M3nL/escosia-celtic.png", link: "https://liverpoolfc.com" },
          { name: "Rangers", img: "https://i.ibb.co/dndmD4R/escosia-rangers.png", link: "https://liverpoolfc.com" }
        ]
      },
      {
        name: "Suiza",
        img: "https://i.ibb.co/GPFZSd5/suiza.png",
        clubs: [
          { name: "Basilea", img: "https://i.ibb.co/6kkDGBd/suiza-basilea.png", link: "https://liverpoolfc.com" },
          { name: "Young Boys", img: "https://i.ibb.co/SDNzFBT8/suiza-youngboys.png", link: "https://liverpoolfc.com" }
        ]
      },
      {
        name: "Grecia",
        img: "https://i.ibb.co/TmJ9Fkb/grecia.png",
        clubs: [
          { name: "Olympiacos", img: "https://i.ibb.co/Y7xxfN7Q/grecia-olympiacos.png", link: "https://liverpoolfc.com" }
        ]
      },
      {
        name: "Croacia",
        img: "https://i.ibb.co/fqk2m2c/croacia.png",
        clubs: [
          { name: "Dinamo Zacreb", img: "https://i.ibb.co/spCzPcgh/croacia-dinamozacreb.png", link: "https://liverpoolfc.com" }
        ]
      },
      {
        name: "Dinamarca",
        img: "https://i.ibb.co/grZ3VDT/dinamarca.png",
        clubs: [
          { name: "Copenhagen", img: "https://i.ibb.co/j23rSFd/dinamarca-copenhagen.png", link: "https://liverpoolfc.com" }
        ]
      },
      {
        name: "Austria",
        img: "https://i.ibb.co/wg3mYd2/austria.png",
        clubs: [
          { name: "Salzburgo", img: "https://i.ibb.co/zh52qYjq/austria-salzburgo.png", link: "https://liverpoolfc.com" }
        ]
      }
    ]
  },
  {
    name: "CONMEBOL",
    img: "https://i.ibb.co/LXt8SSg8/conmebol.png",
    countries: [
      {
        name: "Argentina",
        img: "https://i.ibb.co/NLfN2vQ/argentina.png",
        clubs: [
          { name: "Boca Juniors", img: "https://i.ibb.co/Q4MDhMz/argentina-bocajunior.png", link: "https://bocajuniors.com" },
          { name: "Racing", img: "https://i.ibb.co/DPSjPvLK/argentina-racing.png", link: "https://bocajuniors.com" },
          { name: "River Plate", img: "https://i.ibb.co/WNkHd9qD/argentina-riverplate.png", link: "https://riverplate.com" }
        ]
      },
      {
        name: "Brasil",
        img: "https://i.ibb.co/wJwvpCV/brasil.png",
        clubs: [
          { name: "Flamengo", img: "https://i.ibb.co/79fPjbN/alemania-unionberlin.png", link: "https://flamengo.com" },
          { name: "Palmeiras", img: "https://i.ibb.co/Cpt0FMHv/alemania-augsburgo.png", link: "https://palmeiras.com" }
        ]
      },
      {
        name: "Colombia",
        img: "https://i.ibb.co/pZtNt58/colombia-1.png",
        clubs: [
          { name: "Flamengo", img: "https://i.ibb.co/79fPjbN/alemania-unionberlin.png", link: "https://flamengo.com" },
          { name: "Palmeiras", img: "https://i.ibb.co/Cpt0FMHv/alemania-augsburgo.png", link: "https://palmeiras.com" }
        ]
      }
    ]
  }
];

// Índices actuales
let assocIndex = 0;
let countryIndex = 0;
let clubIndex = 0;

// Inicialización
function init() {
  updateAssociation();
  updateCountry();
  updateClub();
}

// Cambiar Asociación
function changeAssociation(step) {
  assocIndex = (assocIndex + step + associations.length) % associations.length;
  countryIndex = 0; // resetear país
  clubIndex = 0; // resetear club
  updateAssociation();
  updateCountry();
  updateClub();
}

// Cambiar País
function changeCountry(step) {
  const countries = associations[assocIndex].countries;
  countryIndex = (countryIndex + step + countries.length) % countries.length;
  clubIndex = 0; // resetear club
  updateCountry();
  updateClub();
}

// Cambiar Club
function changeClub(step) {
  const clubs = associations[assocIndex].countries[countryIndex].clubs;
  clubIndex = (clubIndex + step + clubs.length) % clubs.length;
  updateClub();
}

// Actualizar Asociación
function updateAssociation() {
  const assoc = associations[assocIndex];
  document.getElementById("fifa-association-img").src = assoc.img;
  document.getElementById("fifa-association-name").textContent = assoc.name;
}

// Actualizar País
function updateCountry() {
  const country = associations[assocIndex].countries[countryIndex];
  document.getElementById("fifa-country-img").src = country.img;
  document.getElementById("fifa-country-name").textContent = country.name;
}

// Actualizar Club
function updateClub() {
  const club = associations[assocIndex].countries[countryIndex].clubs[clubIndex];
  document.getElementById("fifa-club-img").src = club.img;
  document.getElementById("fifa-club-name").textContent = club.name;
  document.getElementById("fifa-select-btn").href = club.link;
}

// Iniciar al cargar
window.onload = init;
