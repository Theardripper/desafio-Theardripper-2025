
class AbrigoAnimais {

  constructor() {
    this.animais = {
      'Rex': { especie: 'cao', brinquedos: ['RATO','BOLA'] },
      'Mimi': { especie: 'gato', brinquedos: ['BOLA','LASER'] },
      'Fofo': { especie: 'gato', brinquedos: ['BOLA','RATO','LASER'] },
      'Zero': { especie: 'gato', brinquedos: ['RATO','BOLA'] },
      'Bola': { especie: 'cao', brinquedos: ['CAIXA','NOVELO'] },
      'Bebe': { especie: 'cao', brinquedos: ['LASER','RATO','BOLA'] },
      'Loco': { especie: 'jabuti', brinquedos: ['SKATE','RATO'] }
    };
    this.validToys = new Set();
    Object.values(this.animais).forEach(a => a.brinquedos.forEach(b => this.validToys.add(b)));
  }

  
  isSubsequence(seq, arr) {
    let i = 0;
    for (const x of arr) {
      if (seq[i] === x) i++;
      if (i === seq.length) return true;
    }
    return seq.length === 0;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    
    const parseList = s => {
      if (!s || s.trim() === '') return [];
      return s.split(',').map(x => x.trim()).filter(x => x !== '');
    };

    const p1 = parseList(brinquedosPessoa1).map(x => x.toUpperCase());
    const p2 = parseList(brinquedosPessoa2).map(x => x.toUpperCase());
    const ordem = parseList(ordemAnimais);

    
    const upperOrdem = ordem.map(x => {
      const norm = x.charAt(0).toUpperCase() + x.slice(1);
      return norm;
    });

    
    const seenAnimais = new Set();
    for (const a of upperOrdem) {
      if (seenAnimais.has(a)) {
        return { erro: 'Animal inválido' };
      }
      seenAnimais.add(a);
      if (!this.animais[a]) {
        return { erro: 'Animal inválido' };
      }
    }

    
    const validateToys = arr => {
      const seen = new Set();
      for (const t of arr) {
        if (!this.validToys.has(t)) return false;
        if (seen.has(t)) return false;
        seen.add(t);
      }
      return true;
    };

    if (!validateToys(p1) || !validateToys(p2)) {
      return { erro: 'Brinquedo inválido' };
    }

    const animaisOrdenados = Array.from(seenAnimais).sort((a,b)=> a.localeCompare(b));

    const resultadoLista = [];
    const countP1 = { cnt: 0 };
    const countP2 = { cnt: 0 };

    for (const animalName of animaisOrdenados) {
      const animal = this.animais[animalName];
      const prefs = animal.brinquedos;

      
      const p1Qualify = (() => {
        if (animalName === 'Loco') {
          
          const setP1 = new Set(p1);
          return prefs.every(t => setP1.has(t));
        } else {
          return this.isSubsequence(prefs, p1);
        }
      })();

      const p2Qualify = (() => {
        if (animalName === 'Loco') {
          const setP2 = new Set(p2);
          return prefs.every(t => setP2.has(t));
        } else {
          return this.isSubsequence(prefs, p2);
        }
      })();

      
      let owner = 'abrigo';
      if (p1Qualify && !p2Qualify) {
        // check max 3 animals for person1
        if (countP1.cnt < 3) {
          owner = 'pessoa 1';
          countP1.cnt++;
        } else {
          owner = 'abrigo';
        }
      } else if (!p1Qualify && p2Qualify) {
        if (countP2.cnt < 3) {
          owner = 'pessoa 2';
          countP2.cnt++;
        } else {
          owner = 'abrigo';
        }
      } else {
        // both qualify or none qualify => abrigo
        owner = 'abrigo';
      }

      resultadoLista.push(`${animalName} - ${owner}`);
    }

    return { lista: resultadoLista, erro: false };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
