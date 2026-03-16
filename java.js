// Mobile Menu Toggle - Common to all pages
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
if (mobileMenu && navLinks) {
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });
}

// Password Analysis Page JavaScript
const passwordInput = document.getElementById('passwordInput');
const togglePassword = document.getElementById('togglePassword');
const progressFill = document.getElementById('progressFill');
const progressLabel = document.getElementById('progressLabel');
const scoreValue = document.getElementById('scoreValue');
const scoreLabel = document.getElementById('scoreLabel');
const complexityValue = document.getElementById('complexityValue');
const complexityDesc = document.getElementById('complexityDesc');
const entropyValue = document.getElementById('entropyValue');
const entropyDesc = document.getElementById('entropyDesc');
const crackTimeValue = document.getElementById('crackTimeValue');
const patternsList = document.getElementById('patternsList');
const suggestionsList = document.getElementById('suggestionsList');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Common passwords list
const commonPasswords = ['password','123456','12345678','qwerty','abc123','monkey','1234567','letmein','trustno1','dragon','baseball','iloveyou','master','sunshine','ashley','bailey','passw0rd','shadow','123123','654321','superman','qazwsx','michael','football','password1','password123','welcome','jesus','ninja','mustang','password12','admin','login','hello','bonjour','motdepasse','azerty','secret','princess'];

// Dictionary words
const dictionaryWords = ['bonjour','merci','securite','motdepasse','cheval','maison','voiture','famille','amis','amour','soleil','lune','etoile','ciel','terre','eau','feu','air','arbre','fleur','chat','chien','oiseau','poisson','livre','musique','voyage','sport','jeu','temps','jour','nuit','matin','soir','annee','mois','semaine','ville','pays','monde','hello','thanks','security','password','horse','house','car','family','friends','love','sun','moon','star','sky','earth','water','fire','air','tree','flower','cat','dog','bird','fish','book','music','travel','sport','game','weather','day','night','morning','evening','year','month','week','city','country','world','princess','prince','king','queen','angel','devil','hero','winner','champion','star','dream','magic','power','peace','freedom','truth','wisdom','courage','honor','victory'];

// Keyboard patterns
const keyboardPatterns = ['qwerty','qwertz','azerty','wsad','zqsd','qwert','asdf','zxcv','poiuy','mnbvc','lkjh','1234','2345','3456','4567','5678','6789','7890','abcd','bcde','cdef','defg','efgh','fghi','ghij','hijk','ijkl','jklm','klmn','lmno','mnop','nopq','opqr','pqrs','qrst','rstu','stuv','tuvw','uvwx','vwxy','wxyz','aaa','bbb','ccc','ddd','eee','fff','ggg','hhh','iii','jjj','kkk','lll','mmm','nnn','ooo','ppp','qqq','rrr','sss','ttt','uuu','vvv','www','xxx','yyy','zzz','000','111','222','333','444','555','666','777','888','999'];

// Leetspeak map
const leetspeakMap = {'a':['4','@'],'e':['3'],'i':['1','!'],'o':['0'],'s':['5','$'],'t':['7'],'l':['1'],'b':['8'],'g':['9'],'z':['2']};

// Toggle password visibility
if (togglePassword) {
    togglePassword.addEventListener('click', () => {
        const type = passwordInput.type === 'password' ? 'text' : 'password';
        passwordInput.type = type;
        togglePassword.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
    });
}

// Check if password is common
function isCommonPassword(password) {
    const lower = password.toLowerCase();
    if (commonPasswords.includes(lower)) return true;
    for (const common of commonPasswords) {
        if (lower === common) return true;
        let leet = lower;
        for (const [char, replacements] of Object.entries(leetspeakMap)) {
            for (const rep of replacements) {
                if (leet.replace(new RegExp(rep, 'g'), char) === common) return true;
            }
        }
    }
    return false;
}

// Detect keyboard patterns
function detectKeyboardPatterns(password) {
    const lower = password.toLowerCase();
    const found = [];
    for (const pattern of keyboardPatterns) {
        if (lower.includes(pattern)) found.push('Séquence clavier: ' + pattern);
    }
    return found;
}

// Detect dictionary words
function detectDictionaryWords(password) {
    const lower = password.toLowerCase();
    const found = [];
    for (const word of dictionaryWords) {
        if (lower.includes(word) && word.length >= 4) found.push('Mot du dictionnaire: ' + word);
    }
    return found;
}

// Detect repeated characters
function detectRepeatedChars(password) {
    const found = [];
    const regex = /(.)\1{2,}/g;
    let match;
    while ((match = regex.exec(password)) !== null) found.push('Caractère répété: "' + match[1] + '"');
    return found;
}

// Detect dates
function detectDates(password) {
    const found = [];
    const yearRegex = /(18|70)\d{2}/g;
    let match;
    const years = new Set();
    while ((match = yearRegex.exec(password)) !== null) {
        const year = parseInt(match[0]);
        if (year >= 1950 && year <= 2030) years.add(match[0]);
    }
    years.forEach(year => found.push('Année détectée: ' + year));
    return found;
}

// Calculate entropy
function calculateEntropy(password) {
    let charsetSize = 0;
    if (/[a-z]/.test(password)) charsetSize += 26;
    if (/[A-Z]/.test(password)) charsetSize += 26;
    if (/[0-9]/.test(password)) charsetSize += 10;
    if (/[^a-zA-Z0-9]/.test(password)) charsetSize += 32;
    if (charsetSize === 0) return 0;
    return Math.floor(password.length * Math.log2(charsetSize));
}

// Calculate crack time
function calculateCrackTime(entropy) {
    const guessesPerSecond = 10000000000;
    const totalGuesses = Math.pow(2, entropy);
    const seconds = totalGuesses / guessesPerSecond;
    if (seconds < 1) return 'Instantané';
    if (seconds < 60) return Math.floor(seconds) + ' secondes';
    if (seconds < 3600) return Math.floor(seconds / 60) + ' minutes';
    if (seconds < 86400) return Math.floor(seconds / 3600) + ' heures';
    if (seconds < 31536000) return Math.floor(seconds / 86400) + ' jours';
    if (seconds < 31536000 * 100) return Math.floor(seconds / 31536000) + ' années';
    if (seconds < 31536000 * 1000000) return Math.floor(seconds / 31536000 / 1000) + ' millénaires';
    return 'Milliards d\'années';
}

// Calculate security score
function calculateSecurityScore(password) {
    const length = password.length;
    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^a-zA-Z0-9]/.test(password);
    
    let charsetSize = 0;
    if (hasLower) charsetSize += 26;
    if (hasUpper) charsetSize += 26;
    if (hasNumber) charsetSize += 10;
    if (hasSpecial) charsetSize += 32;
    
    let score = 0;
    
    // Length scoring
    if (length >= 16) score += 40;
    else if (length >= 14) score += 35;
    else if (length >= 12) score += 30;
    else if (length >= 10) score += 25;
    else if (length >= 8) score += 20;
    else if (length >= 6) score += 15;
    else if (length >= 4) score += 10;
    else score += 5;
    
    // Character type scoring
    let typeCount = 0;
    if (hasLower) typeCount++;
    if (hasUpper) typeCount++;
    if (hasNumber) typeCount++;
    if (hasSpecial) typeCount++;
    
    if (typeCount === 4) score += 35;
    else if (typeCount === 3) score += 25;
    else if (typeCount === 2) score += 15;
    else score += 5;
    
    // Entropy scoring
    const entropy = calculateEntropy(password);
    if (entropy >= 100) score += 25;
    else if (entropy >= 80) score += 20;
    else if (entropy >= 60) score += 15;
    else if (entropy >= 40) score += 10;
    else if (entropy >= 25) score += 5;
    
    // Pattern penalty
    const motifs = detectAllPatterns(password);
    if (motifs.length > 0) score = Math.floor(score * Math.max(0.3, 1 - (motifs.length * 0.1)));
    
    return {
        score: Math.min(Math.max(score, 0), 100),
        entropy: entropy,
        length: length,
        typeCount: typeCount,
        hasLower: hasLower,
        hasUpper: hasUpper,
        hasNumber: hasNumber,
        hasSpecial: hasSpecial
    };
}

// Detect all patterns
function detectAllPatterns(password) {
    const allPatterns = [];
    allPatterns.push(...detectKeyboardPatterns(password));
    allPatterns.push(...detectDictionaryWords(password));
    allPatterns.push(...detectRepeatedChars(password));
    allPatterns.push(...detectDates(password));
    return allPatterns;
}

// Main analysis function
function analyzePassword(password) {
    if (!password) {
        resetDisplay();
        return;
    }
    const result = calculateSecurityScore(password);
    const motifs = detectAllPatterns(password);
    const isCommon = isCommonPassword(password);
    updateProgressBar(result.score);
    updateScore(result);
    updateComplexity(result);
    updateEntropy(result.entropy);
    updateCrackTime(result.entropy);
    updatePatterns(motifs, isCommon);
    updateSuggestions(result, motifs, isCommon);
}

// Update progress bar
function updateProgressBar(score) {
    let label = 'Très faible';
    let className = 'weak';
    
    if (score >= 90) { label = 'Excellent'; className = 'strong'; }
    else if (score >= 75) { label = 'Très bon'; className = 'strong'; }
    else if (score >= 60) { label = 'Bon'; className = 'good'; }
    else if (score >= 45) { label = 'Moyen'; className = 'fair'; }
    else if (score >= 30) { label = 'Faible'; className = 'weak'; }
    else if (score >= 15) { label = 'Très faible'; className = 'weak'; }
    
    progressFill.style.width = score + '%';
    progressFill.className = 'progress-fill ' + className;
    progressLabel.textContent = label;
}

// Update score display
function updateScore(result) {
    scoreValue.textContent = result.score + '%';
    let label = 'Entrez un mot de passe';
    let className = '';
    
    if (result.score >= 90) { label = 'Excellent'; className = 'score-strong'; }
    else if (result.score >= 75) { label = 'Très bon'; className = 'score-strong'; }
    else if (result.score >= 60) { label = 'Bon'; className = 'score-good'; }
    else if (result.score >= 45) { label = 'Moyen'; className = 'score-good'; }
    else if (result.score >= 30) { label = 'Faible'; className = 'score-fair'; }
    else if (result.score >= 15) { label = 'Très faible'; className = 'score-weak'; }
    else if (result.score > 0) { label = 'Extrêmement faible'; className = 'score-weak'; }
    
    scoreLabel.textContent = label;
    scoreLabel.className = 'score-label ' + className;
}

// Update complexity display
function updateComplexity(result) {
    let label = 'Très simple';
    let className = 'danger';
    
    if (result.length >= 20 && result.typeCount >= 4) { label = 'Excellente'; className = 'safe'; }
    else if (result.length >= 16 && result.typeCount >= 4) { label = 'Excellente'; className = 'safe'; }
    else if (result.length >= 14 && result.typeCount >= 3) { label = 'Très bonne'; className = 'safe'; }
    else if (result.length >= 12 && result.typeCount >= 3) { label = 'Bonne'; className = 'safe'; }
    else if (result.length >= 10 && result.typeCount >= 2) { label = 'Moyenne'; className = 'warning'; }
    else if (result.length >= 8 && result.typeCount >= 2) { label = 'Basique'; className = 'warning'; }
    else if (result.length >= 6) { label = 'Faible'; className = 'danger'; }
    
    complexityValue.textContent = label;
    complexityValue.className = 'analysis-card-value ' + className;
    complexityDesc.textContent = result.length + ' caractères, ' + result.typeCount + ' type(s) utilisés';
}

// Update entropy display
function updateEntropy(entropy) {
    entropyValue.textContent = entropy + ' bits';
    let label = 'Très faible';
    let className = 'danger';
    
    if (entropy >= 100) { label = 'Excellente'; className = 'safe'; }
    else if (entropy >= 80) { label = 'Très bonne'; className = 'safe'; }
    else if (entropy >= 60) { label = 'Bonne'; className = 'safe'; }
    else if (entropy >= 45) { label = 'Moyenne'; className = 'warning'; }
    else if (entropy >= 30) { label = 'Faible'; className = 'warning'; }
    
    entropyValue.className = 'analysis-card-value ' + className;
    entropyDesc.textContent = 'Entropie ' + label.toLowerCase();
}

// Update crack time display
function updateCrackTime(entropy) {
    crackTimeValue.textContent = calculateCrackTime(entropy);
}

// Update patterns display
function updatePatterns(motifs, isCommon) {
    patternsList.innerHTML = '';
    if (motifs.length === 0 && !isCommon) {
        patternsList.innerHTML = '<li class="pattern-item"><span class="pattern-icon safe"><i class="fas fa-check"></i></span><span>Aucun motif faible détecté</span></li>';
    } else {
        if (isCommon) patternsList.innerHTML += '<li class="pattern-item"><span class="pattern-icon danger"><i class="fas fa-times"></i></span><span>Mot de passe courant</span></li>';
        motifs.forEach(motif => {
            patternsList.innerHTML += '<li class="pattern-item"><span class="pattern-icon danger"><i class="fas fa-exclamation-triangle"></i></span><span>' + motif + '</span></li>';
        });
    }
}

// Update suggestions display
function updateSuggestions(result, motifs, isCommon) {
    suggestionsList.innerHTML = '';
    if (result.score >= 85 && motifs.length === 0 && !isCommon) {
        suggestionsList.innerHTML = '<li class="suggestion-item"><span class="suggestion-icon optional"><i class="fas fa-check"></i></span><div class="suggestion-content"><h4>Excellent mot de passe!</h4><p>Votre mot de passe est très sécurisé et complexe</p></div></li>';
        return;
    }
    
    const suggestions = [];
    if (result.length < 16) suggestions.push({ icon: 'important', title: 'Longueur insuffisante', desc: 'Utilisez au moins 16 caractères pour une sécurité optimale' });
    if (!result.hasUpper) suggestions.push({ icon: 'recommended', title: 'Ajoutez des majuscules', desc: 'Incluez des lettres majuscules (A-Z)' });
    if (!result.hasNumber) suggestions.push({ icon: 'recommended', title: 'Ajoutez des chiffres', desc: 'Incluez des chiffres (0-9)' });
    if (!result.hasSpecial) suggestions.push({ icon: 'recommended', title: 'Ajoutez des caractères spéciaux', desc: 'Utilisez @, #, $, !, %, &, *, etc.' });
    if (motifs.length > 0) suggestions.push({ icon: 'important', title: 'Motifs détectés', desc: 'Évitez les séquences prévisibles' });
    if (isCommon) suggestions.unshift({ icon: 'important', title: 'Mot de passe courant détecté', desc: 'Ce mot de passe est trop courant et facile à deviner' });
    
    const iconMap = { important: '<i class="fas fa-exclamation-triangle"></i>', recommended: '<i class="fas fa-lightbulb"></i>', optional: '<i class="fas fa-check"></i>' };
    suggestions.forEach(s => {
        suggestionsList.innerHTML += '<li class="suggestion-item"><span class="suggestion-icon ' + s.icon + '">' + iconMap[s.icon] + '</span><div class="suggestion-content"><h4>' + s.title + '</h4><p>' + s.desc + '</p></div></li>';
    });
}

// Reset display
function resetDisplay() {
    progressFill.style.width = '0%';
    progressFill.className = 'progress-fill';
    progressLabel.textContent = 'En attente...';
    scoreValue.textContent = '--';
    scoreLabel.textContent = 'Entrez un mot de passe';
    scoreLabel.className = 'score-label';
    complexityValue.textContent = '--';
    complexityDesc.textContent = 'Combinaison de caractères';
    entropyValue.textContent = '--';
    entropyDesc.textContent = 'Bits d\'entropie';
    crackTimeValue.textContent = '--';
    patternsList.innerHTML = '<li class="pattern-item"><span class="pattern-icon safe"><i class="fas fa-check"></i></span><span>Aucun motif faible détecté</span></li>';
    suggestionsList.innerHTML = '<li class="suggestion-item"><span class="suggestion-icon recommended"><i class="fas fa-lightbulb"></i></span><div class="suggestion-content"><h4>Entrez un mot de passe</h4><p>Recevez des suggestions personnalisées pour améliorer sa sécurité</p></div></li>';
}

// Copy password button
const copyResultBtn = document.getElementById('copyResult');
if (copyResultBtn) {
    copyResultBtn.addEventListener('click', function() {
        const password = passwordInput.value;
        if (!password) {
            showToast('Veuillez entrer un mot de passe');
            return;
        }
        
        navigator.clipboard.writeText(password).then(() => {
            this.innerHTML = '<i class="fas fa-check"></i> Mot de passe copié';
            showToast('Mot de passe copié!');
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-copy"></i> Copier le mot de Passe';
            }, 3000);
        }).catch(() => {
            showToast('Erreur lors de la copie');
        });
    });
}

// Show toast notification
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Input event listener
if (passwordInput) {
    passwordInput.addEventListener('input', (e) => {
        analyzePassword(e.target.value);
    });
}
