(() => {
  'use strict';

  const STORAGE_KEY = 'psagot-progress-state-v1';
  const BACKUP_VERSION = 1;
  const SEMESTERS = ['א', 'ב', 'ג'];
  const DEFAULT_YEARS = ['שנה א', 'שנה ב', 'שנה ג', 'שנה ד'];

  const CATEGORIES = [
    { id: 'mandatory', name: 'קורסי חובה', managed: false },
    { id: 'csElectives', name: 'קורסי בחירה במדעי המחשב', managed: true },
    { id: 'isElectives', name: 'קורסי בחירה במערכות מידע', managed: true },
    { id: 'general', name: 'קורסים כלליים', managed: true }
  ];

  const TRACKS = {
    csResearcher: {
      name: 'חוקר מדעי המחשב',
      requirements: {
        csElectives: 23,
        isElectives: 6,
        general: 6
      }
    },
    isResearcher: {
      name: 'חוקר מערכות מידע',
      requirements: {
        isElectives: 19,
        csElectives: 10,
        general: 6
      }
    }
  };

  const mandatoryCoursesSeed = [
    { year: 'שנה א', semester: 'א', name: 'מבוא ללוגיקה ותורת הקבוצות', number: '201-1-9531', credits: 5.0 },
    { year: 'שנה א', semester: 'א', name: 'אלגברה ליניארית להנדסה', number: '202-1-1021', credits: 4.5 },
    { year: 'שנה א', semester: 'א', name: 'יישומים מתמטיים במדעי המחשב', number: '202-1-1011', credits: 1.0 },
    { year: 'שנה א', semester: 'א', name: 'מבוא למדעי המחשב', number: '382-1-1101', credits: 5.0 },
    { year: 'שנה א', semester: 'א', name: 'מבוא להנדסת נתונים', number: '202-1-1531', credits: 3.5 },

    { year: 'שנה א', semester: 'ב', name: 'חדו"א א\'1 להנדסת תוכנה ומדעי המחשב', number: '202-1-1061', credits: 5.0 },
    { year: 'שנה א', semester: 'ב', name: 'מבנים בדידים וקומבינטוריקה', number: '202-1-5181', credits: 5.0 },
    { year: 'שנה א', semester: 'ב', name: 'עקרונות תכנות מונחה עצמים', number: '202-1-1031', credits: 3.0 },
    { year: 'שנה א', semester: 'ב', name: 'מבני נתונים', number: '202-1-0021', credits: 5.0 },
    { year: 'שנה א', semester: 'ב', name: 'אנגלית מתקדמים ב׳', number: '153-1-5051', credits: 2.0 },
    { year: 'שנה א', semester: 'ב', name: 'מבוא להנדסת תוכנה', number: '372-1-1105', credits: 4.0 },

    { year: 'שנה ב', semester: 'א', name: 'בסיסי נתונים', number: '202-1-2041', credits: 3.5 },
    { year: 'שנה ב', semester: 'א', name: 'תכנון אלגוריתמים', number: '202-1-2031', credits: 5.0 },
    { year: 'שנה ב', semester: 'א', name: 'תכנות מערכות', number: '202-1-2031', credits: 5.0 },
    { year: 'שנה ב', semester: 'א', name: 'חדו"א א\'2 להנדסת תוכנה ומדעי המחשב', number: '201-1-2371', credits: 5.0 },
    { year: 'שנה ב', semester: 'א', name: 'מבנה מערכות מחשוב', number: '372-1-2501', credits: 3.5 },

    { year: 'שנה ב', semester: 'ב', name: 'הסתברות להנדסת תוכנה', number: '202-1-2011', credits: 2.5 },
    { year: 'שנה ב', semester: 'ב', name: 'מודלים חישוביים', number: '202-1-2051', credits: 5.0 },
    { year: 'שנה ב', semester: 'ב', name: 'עקרונות שפות תכנות', number: '202-1-2051', credits: 5.0 },
    { year: 'שנה ב', semester: 'ב', name: 'פיסיקה מודרנית להנדסת תוכנה', number: '203-1-1651', credits: 3.5 },
    { year: 'שנה ב', semester: 'ב', name: 'ניתוח ועיצוב מערכות להנדסת תוכנה', number: '372-1-3401', credits: 5.0 },

    { year: 'שנה ג', semester: 'א', name: 'עקרונות הקומפילציה / עקרונות מדעי המחשב / מבוא ללמידה חישובית', number: '202-1-3081', credits: 5.0 },
    { year: 'שנה ג', semester: 'א', name: 'יסודות הנדסת תוכנה', number: '202-1-3051', credits: 3.5 },
    { year: 'שנה ג', semester: 'א', name: 'מעבדה בתכנות מערכות', number: '202-1-2081', credits: 2.0 },
    { year: 'שנה ג', semester: 'א', name: 'מבוא לתקשורת נתונים', number: '372-1-3041', credits: 3.5 },
    { year: 'שנה ג', semester: 'א', name: 'סטטיסטיקה', number: '372-1-3071', credits: 3.5 },

    { year: 'שנה ג', semester: 'ב', name: 'מערכות הפעלה', number: '202-1-3031', credits: 5.0 },
    { year: 'שנה ג', semester: 'ב', name: 'סדנא ליישום פרויקט תוכנה', number: '202-1-5141', credits: 3.0 },
    { year: 'שנה ג', semester: 'ב', name: 'אימות תוכנה בשיטות פורמליות', number: '202-1-3061', credits: 5.0 },
    { year: 'שנה ג', semester: 'ב', name: 'אבטחת מחשבים ורשתות תקשורת', number: '372-1-4601', credits: 3.5 },

    { year: 'שנה ד', semester: 'א', name: 'פרויקט-תיזה', number: '373-1-5001', credits: 4.0 },
    { year: 'שנה ד', semester: 'א', name: 'הנדסת איכות תוכנה', number: '372-1-3501', credits: 3.5 },
    { year: 'שנה ד', semester: 'א', name: 'אנליזה נומרית ואופטימיזציה להנדסת נתונים', number: '382-1-2705', credits: 3.5 },
    { year: 'שנה ד', semester: 'א', name: 'מבוא לבינה מלאכותית להנדסת תוכנה', number: '372-1-3503', credits: 3.5 },

    { year: 'שנה ד', semester: 'ב', name: 'פרויקט-תיזה', number: '373-1-5002', credits: 4.0 }
  ];

  const mandatoryRequiredCredits = sumCredits(mandatoryCoursesSeed);

  let state = loadState();
  let activeForm = null;
  let addYearCategory = null;
  let addSemesterTarget = null;
  let saveTimer = null;
  let installPrompt = null;

  const refs = {
    app: document.getElementById('app'),
    categoryList: document.getElementById('categoryList'),
    trackSelect: document.getElementById('trackSelect'),
    searchInput: document.getElementById('searchInput'),
    sortSelect: document.getElementById('sortSelect'),
    themeToggle: document.getElementById('themeToggle'),
    installButton: document.getElementById('installButton'),
    exportBackupButton: document.getElementById('exportBackupButton'),
    importBackupInput: document.getElementById('importBackupInput'),
    pdfButton: document.getElementById('pdfButton'),
    saveIndicator: document.getElementById('saveIndicator'),
    overallRing: document.getElementById('overallRing'),
    overallPercent: document.getElementById('overallPercent'),
    overallCredits: document.getElementById('overallCredits'),
    overallProgressBar: document.getElementById('overallProgressBar'),
    overallSubtitle: document.getElementById('overallSubtitle'),
    courseFormTemplate: document.getElementById('courseFormTemplate'),
    courseModal: document.getElementById('courseModal'),
    courseModalContent: document.getElementById('courseModalContent'),
    printSummary: document.getElementById('printSummary')
  };

  init();

  function init() {
    applyTheme();
    bindTopControls();
    registerServiceWorker();
    render();
  }

  function bindTopControls() {
    refs.trackSelect.value = state.track;
    refs.sortSelect.value = state.sort || 'default';

    refs.trackSelect.addEventListener('change', () => {
      state.track = refs.trackSelect.value;
      saveState();
      render();
    });

    refs.searchInput.addEventListener('input', () => {
      render();
    });

    refs.sortSelect.addEventListener('change', () => {
      state.sort = refs.sortSelect.value;
      saveState();
      render();
    });

    refs.themeToggle.addEventListener('click', () => {
      state.theme = currentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme();
      saveState();
    });

    refs.exportBackupButton.addEventListener('click', exportBackup);
    refs.importBackupInput.addEventListener('change', importBackup);
    refs.pdfButton.addEventListener('click', exportPdfSummary);

    refs.courseModal?.addEventListener('click', (event) => {
      if (event.target.closest('[data-close-modal]')) closeCourseModal();
    });

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && activeForm) closeCourseModal();
    });

    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      installPrompt = event;
      refs.installButton.classList.remove('hidden');
    });

    refs.installButton.addEventListener('click', async () => {
      if (!installPrompt) return;
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      refs.installButton.classList.add('hidden');
    });
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      return normalizeState(parsed);
    } catch (error) {
      console.warn('Failed loading saved state, using defaults', error);
      return createInitialState();
    }
  }

  function createInitialState() {
    const structure = {};

    CATEGORIES.forEach((category) => {
      structure[category.id] = DEFAULT_YEARS.map((year) => ({ title: year, semesters: [] }));
    });

    const courses = mandatoryCoursesSeed.map((course, index) => {
      ensureSemester(structure, 'mandatory', course.year, course.semester);
      return {
        id: createId(),
        category: 'mandatory',
        year: course.year,
        semester: course.semester,
        name: course.name,
        number: course.number,
        credits: course.credits,
        grade: '',
        completed: false,
        binary: false,
        order: index + 1
      };
    });

    return {
      version: BACKUP_VERSION,
      track: 'csResearcher',
      theme: 'system',
      sort: 'default',
      open: createDefaultOpenState(structure),
      structure,
      courses
    };
  }

  function normalizeState(input) {
    const base = createInitialState();
    const next = {
      ...base,
      ...input,
      version: BACKUP_VERSION,
      track: TRACKS[input?.track] ? input.track : base.track,
      theme: ['light', 'dark', 'system'].includes(input?.theme) ? input.theme : base.theme,
      sort: ['default', 'name', 'grade', 'credits'].includes(input?.sort) ? input.sort : base.sort,
      open: input?.open && typeof input.open === 'object' ? input.open : base.open,
      structure: input?.structure && typeof input.structure === 'object' ? input.structure : base.structure,
      courses: Array.isArray(input?.courses) ? input.courses : base.courses
    };

    CATEGORIES.forEach((category) => {
      if (!Array.isArray(next.structure[category.id])) {
        next.structure[category.id] = DEFAULT_YEARS.map((year) => ({ title: year, semesters: [] }));
      }

      DEFAULT_YEARS.forEach((year) => ensureYear(next.structure, category.id, year));
    });

    next.courses = next.courses.map((course, index) => normalizeCourse(course, index));
    next.courses.forEach((course) => {
      ensureSemester(next.structure, course.category, course.year, course.semester);
    });

    return next;
  }

  function normalizeCourse(course, index) {
    const category = CATEGORIES.some((item) => item.id === course.category) ? course.category : 'mandatory';
    const semester = SEMESTERS.includes(course.semester) ? course.semester : 'א';
    const credits = Number.isFinite(Number(course.credits)) ? Math.max(0, Number(course.credits)) : 0;
    const gradeValue = course.grade === null || course.grade === undefined ? '' : String(course.grade);

    return {
      id: course.id || createId(),
      category,
      year: String(course.year || 'שנה א').trim() || 'שנה א',
      semester,
      name: String(course.name || 'קורס ללא שם').trim() || 'קורס ללא שם',
      number: String(course.number || '').trim(),
      credits,
      grade: gradeValue,
      completed: Boolean(course.completed),
      binary: Boolean(course.binary),
      order: Number.isFinite(Number(course.order)) ? Number(course.order) : index + 1
    };
  }

  function createDefaultOpenState(structure) {
    const open = {};
    CATEGORIES.forEach((category) => {
      open[openKey('category', category.id)] = category.id === 'mandatory';
      const years = structure[category.id] || [];
      years.forEach((year) => {
        open[openKey('year', category.id, year.title)] = category.id === 'mandatory';
        year.semesters.forEach((semester) => {
          open[openKey('semester', category.id, year.title, semester)] = category.id === 'mandatory';
        });
      });
    });
    return open;
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    showSaving();
  }

  function showSaving() {
    const text = refs.saveIndicator.querySelector('span:last-child');
    refs.saveIndicator.classList.add('saving');
    text.textContent = 'שומר...';
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(() => {
      refs.saveIndicator.classList.remove('saving');
      text.textContent = 'כל השינויים נשמרו';
    }, 650);
  }

  function render() {
    refs.trackSelect.value = state.track;
    refs.sortSelect.value = state.sort || 'default';
    renderOverall();
    renderCategories();
    renderCourseModal();
  }

  function renderOverall() {
    const stats = getDegreeStats();
    const percent = stats.totalRequired > 0 ? clamp((stats.completedCapped / stats.totalRequired) * 100, 0, 100) : 0;

    refs.overallRing.style.setProperty('--ring-value', `${percent}%`);
    refs.overallPercent.textContent = `${formatPercent(percent)}%`;
    refs.overallCredits.textContent = `${formatNumber(stats.completedCapped)} / ${formatNumber(stats.totalRequired)} נק״ז`;
    refs.overallProgressBar.style.width = `${percent}%`;
    refs.overallSubtitle.textContent = `מסלול נוכחי: ${TRACKS[state.track].name}. נק״ז עודפים נספרים בדוח, אבל לא מעלים את הבר מעבר ל-100%.`;
  }

  function renderCategories() {
    refs.categoryList.replaceChildren();
    CATEGORIES.forEach((category) => {
      refs.categoryList.appendChild(renderCategory(category));
    });
  }

  function renderCategory(category) {
    const card = element('article', 'category-card glass');
    const key = openKey('category', category.id);
    const isOpen = state.open[key] !== false;
    const categoryCourses = getCoursesByCategory(category.id);
    const required = getCategoryRequirement(category.id);
    const completed = completedCredits(categoryCourses);
    const capped = Math.min(completed, required);
    const percent = required > 0 ? clamp((capped / required) * 100, 0, 100) : 0;
    const average = weightedAverage(categoryCourses);

    const header = renderCollapseHeader({
      title: category.name,
      subtitle: `${formatNumber(completed)} / ${formatNumber(required)} נק״ז · ${formatAverageText(average)}`,
      metrics: [
        { label: 'התקדמות', value: `${formatPercent(percent)}%` },
        { label: 'קורסים', value: categoryCourses.length }
      ],
      expanded: isOpen,
      controlsId: `category-body-${category.id}`,
      onToggle: () => toggleOpen(key)
    });

    const body = element('div', `collapse-body ${isOpen ? 'open' : ''}`, {
      id: `category-body-${category.id}`
    });
    const inner = element('div', 'collapse-inner');
    const categoryInner = element('div', 'category-inner');

    const progressRow = element('div', 'category-progress-row');
    const progress = element('div', 'progress');
    progress.setAttribute('aria-label', `התקדמות ${category.name}`);
    const fill = element('div', 'progress-fill');
    fill.style.width = `${percent}%`;
    progress.appendChild(fill);
    const progressText = element('div', 'category-progress-text', {}, `${formatNumber(completed)} / ${formatNumber(required)} נק״ז`);
    progressRow.append(progress, progressText);
    categoryInner.appendChild(progressRow);

    const controls = element('div', 'category-controls');
    const addYearButton = element('button', 'secondary-button', { type: 'button' }, 'הוסף שנה');
    addYearButton.addEventListener('click', () => {
      addYearCategory = addYearCategory === category.id ? null : category.id;
      render();
    });
    controls.appendChild(addYearButton);
    categoryInner.appendChild(controls);

    if (addYearCategory === category.id) {
      categoryInner.appendChild(renderAddYearForm(category.id));
    }

    const yearList = element('div', 'year-list');
    const years = state.structure[category.id] || [];
    const searchTerm = normalizedSearch();
    const visibleYears = years.filter((year) => shouldShowYear(category.id, year, searchTerm));

    if (!visibleYears.length) {
      yearList.appendChild(element('div', 'empty-state', {}, searchTerm ? 'לא נמצאו קורסים שמתאימים לחיפוש בקטגוריה הזאת.' : 'אין שנים בקטגוריה הזאת עדיין.'));
    } else {
      visibleYears.forEach((year) => yearList.appendChild(renderYear(category, year)));
    }

    categoryInner.appendChild(yearList);
    inner.appendChild(categoryInner);
    body.appendChild(inner);
    card.append(header, body);
    return card;
  }

  function renderYear(category, year) {
    const card = element('section', 'year-card');
    const key = openKey('year', category.id, year.title);
    const isOpen = state.open[key] !== false;
    const yearCourses = getCoursesByYear(category.id, year.title);
    const stats = groupStats(yearCourses);

    const header = renderCollapseHeader({
      title: year.title,
      subtitle: `${formatNumber(stats.completed)} נק״ז · ${formatAverageText(stats.average)}`,
      metrics: [
        { label: 'סמסטרים', value: year.semesters.length },
        { label: 'קורסים', value: yearCourses.length }
      ],
      expanded: isOpen,
      controlsId: controlId('year', category.id, year.title),
      onToggle: () => toggleOpen(key)
    });

    const body = element('div', `collapse-body ${isOpen ? 'open' : ''}`, {
      id: controlId('year', category.id, year.title)
    });
    const inner = element('div', 'collapse-inner');
    const yearInner = element('div', 'year-inner');

    const controls = element('div', 'year-controls');
    const addSemesterButton = element('button', 'secondary-button', { type: 'button' }, 'הוסף סמסטר');
    addSemesterButton.addEventListener('click', () => {
      const targetKey = `${category.id}::${year.title}`;
      addSemesterTarget = addSemesterTarget === targetKey ? null : targetKey;
      render();
    });
    controls.appendChild(addSemesterButton);

    const deleteYearButton = element('button', 'ghost-button delete-year-button', { type: 'button' }, 'מחק שנה');
    deleteYearButton.addEventListener('click', () => deleteYear(category.id, year.title));
    controls.appendChild(deleteYearButton);
    yearInner.appendChild(controls);

    if (addSemesterTarget === `${category.id}::${year.title}`) {
      yearInner.appendChild(renderAddSemesterForm(category.id, year.title));
    }

    const semesterList = element('div', 'semester-list');
    const searchTerm = normalizedSearch();
    const visibleSemesters = year.semesters.filter((semester) => shouldShowSemester(category.id, year.title, semester, searchTerm));

    if (!visibleSemesters.length) {
      semesterList.appendChild(element('div', 'empty-state', {}, searchTerm ? 'אין קורסים מתאימים לחיפוש בשנה הזאת.' : 'אין סמסטרים בשנה הזאת עדיין. אפשר להוסיף סמסטר א, ב או ג.'));
    } else {
      visibleSemesters.forEach((semester) => semesterList.appendChild(renderSemester(category, year, semester)));
    }

    yearInner.appendChild(semesterList);
    inner.appendChild(yearInner);
    body.appendChild(inner);
    card.append(header, body);
    return card;
  }

  function renderSemester(category, year, semester) {
    const card = element('section', 'semester-card');
    const key = openKey('semester', category.id, year.title, semester);
    const isOpen = state.open[key] !== false;
    const semesterCourses = getCoursesBySemester(category.id, year.title, semester);
    const stats = groupStats(semesterCourses);

    const header = renderCollapseHeader({
      title: `סמסטר ${semester}`,
      subtitle: `${formatNumber(stats.completed)} נק״ז · ${formatAverageText(stats.average)}`,
      metrics: [
        { label: 'קורסים', value: semesterCourses.length }
      ],
      expanded: isOpen,
      controlsId: controlId('semester', category.id, year.title, semester),
      onToggle: () => toggleOpen(key)
    });

    const body = element('div', `collapse-body ${isOpen ? 'open' : ''}`, {
      id: controlId('semester', category.id, year.title, semester)
    });
    const inner = element('div', 'collapse-inner');
    const semesterInner = element('div', 'semester-inner');

    const controls = element('div', 'year-controls');
    const addCourseButton = element('button', 'primary-button', { type: 'button' }, 'הוסף קורס');
    addCourseButton.addEventListener('click', () => {
      activeForm = { mode: 'add', categoryId: category.id, year: year.title, semester };
      openLocation(category.id, year.title, semester);
      render();
    });
    controls.appendChild(addCourseButton);

    const deleteSemesterButton = element('button', 'ghost-button delete-semester-button', { type: 'button' }, 'מחק סמסטר');
    deleteSemesterButton.addEventListener('click', () => deleteSemester(category.id, year.title, semester));
    controls.appendChild(deleteSemesterButton);
    semesterInner.appendChild(controls);

    const courseList = element('div', 'course-list');
    const courses = sortCourses(semesterCourses).filter(matchesSearch);

    if (!courses.length) {
      courseList.appendChild(element('div', 'empty-state', {}, normalizedSearch() ? 'לא נמצאו קורסים בסמסטר הזה לפי החיפוש.' : 'אין קורסים בסמסטר הזה עדיין.'));
    } else {
      courses.forEach((course) => courseList.appendChild(renderCourse(course)));
    }

    semesterInner.appendChild(courseList);
    inner.appendChild(semesterInner);
    body.appendChild(inner);
    card.append(header, body);
    return card;
  }

  function renderCourse(course) {
    const card = element('article', 'course-card');
    const top = element('div', 'course-top');

    const editButton = element('button', 'course-edit', { type: 'button' });
    editButton.setAttribute('aria-label', `עריכת ${course.name}`);
    editButton.addEventListener('click', () => openCourseEditor(course));

    const title = element('span', 'course-title', {}, course.name);
    const number = element('span', 'course-number', {}, course.number || 'ללא מספר קורס');
    editButton.append(title, number);

    const actions = element('div', 'course-actions');

    const quickDoneLabel = element('label', 'quick-check');
    const quickDone = element('input');
    quickDone.type = 'checkbox';
    quickDone.checked = course.completed;
    quickDone.setAttribute('aria-label', `סימון ${course.name} כהושלם`);
    quickDone.addEventListener('change', () => {
      course.completed = quickDone.checked;
      saveState();
      render();
    });
    quickDoneLabel.append(quickDone, element('span', '', {}, 'הושלם'));

    const editSmall = element('button', 'icon-action edit-action', { type: 'button' }, '✎');
    editSmall.setAttribute('aria-label', `עריכת ${course.name}`);
    editSmall.addEventListener('click', () => openCourseEditor(course));

    const deleteSmall = element('button', 'icon-action trash-action', { type: 'button' }, '🗑');
    deleteSmall.setAttribute('aria-label', `מחיקת ${course.name}`);
    deleteSmall.addEventListener('click', () => deleteCourse(course.id));

    actions.append(quickDoneLabel, editSmall, deleteSmall);
    top.append(editButton, actions);

    const badges = element('div', 'course-badges');
    badges.appendChild(element('span', 'badge', {}, `${formatNumber(course.credits)} נק״ז`));
    badges.appendChild(element('span', course.completed ? 'badge done' : 'badge pending', {}, course.completed ? 'הושלם' : 'לא הושלם'));
    if (course.binary) badges.appendChild(element('span', 'badge binary', {}, 'עובר/נכשל'));
    if (!course.binary && course.grade !== '') badges.appendChild(element('span', 'badge', {}, `ציון ${formatNumber(course.grade)}`));
    badges.appendChild(element('span', 'badge muted-badge', {}, `${course.year} · סמסטר ${course.semester}`));

    card.append(top, badges);
    return card;
  }

  function openCourseEditor(course) {
    activeForm = { mode: 'edit', courseId: course.id, categoryId: course.category, year: course.year, semester: course.semester };
    openLocation(course.category, course.year, course.semester);
    render();
  }

  function renderCourseModal() {
    if (!refs.courseModal || !refs.courseModalContent) return;

    refs.courseModalContent.replaceChildren();

    if (!activeForm) {
      refs.courseModal.hidden = true;
      document.body.classList.remove('modal-open');
      return;
    }

    refs.courseModal.hidden = false;
    document.body.classList.add('modal-open');
    refs.courseModalContent.appendChild(renderCourseForm(activeForm));

    window.setTimeout(() => {
      refs.courseModal.querySelector('.modal-sheet')?.focus();
      refs.courseModal.querySelector('[name="name"]')?.focus();
    }, 0);
  }

  function closeCourseModal() {
    activeForm = null;
    render();
  }

  function renderCollapseHeader({ title, subtitle, metrics, expanded, controlsId, onToggle }) {
    const button = element('button', 'collapsible-header', { type: 'button' });
    button.setAttribute('aria-expanded', String(expanded));
    button.setAttribute('aria-controls', controlsId);
    button.addEventListener('click', onToggle);

    const main = element('span', 'header-main');
    main.appendChild(element('span', 'chevron', {}, '‹'));
    const stack = element('span', 'title-stack');
    stack.appendChild(element('span', 'title-text', {}, title));
    stack.appendChild(element('span', 'title-subtitle', {}, subtitle));
    main.appendChild(stack);

    const meta = element('span', 'header-meta');
    metrics.forEach((metric) => {
      const chip = element('span', 'metric-chip');
      chip.append(element('span', '', {}, metric.label), element('strong', '', {}, metric.value));
      meta.appendChild(chip);
    });

    button.append(main, meta);
    return button;
  }

  function renderAddYearForm(categoryId) {
    const form = element('form', 'inline-form');
    const field = element('div', 'field-group');
    const inputId = `add-year-${categoryId}`;
    field.appendChild(element('label', '', { for: inputId }, 'שם שנה'));
    const input = element('input', '', { id: inputId, name: 'yearName', type: 'text', placeholder: 'שנה ה / שנת השלמות / שנת תזה', required: 'true' });
    input.value = suggestNextYearName(categoryId);
    field.appendChild(input);

    const actions = element('div', 'inline-actions');
    const save = element('button', 'primary-button', { type: 'submit' }, 'שמור שנה');
    const cancel = element('button', 'ghost-button', { type: 'button' }, 'ביטול');
    cancel.addEventListener('click', () => {
      addYearCategory = null;
      render();
    });
    actions.append(save, cancel);
    form.append(field, actions);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = input.value.trim();
      if (!name) return input.focus();
      if (getYear(categoryId, name)) {
        alert('כבר קיימת שנה בשם הזה בקטגוריה הזאת.');
        input.focus();
        return;
      }
      ensureYear(state.structure, categoryId, name);
      state.open[openKey('category', categoryId)] = true;
      state.open[openKey('year', categoryId, name)] = true;
      addYearCategory = null;
      saveState();
      render();
    });

    return form;
  }

  function renderAddSemesterForm(categoryId, yearTitle) {
    const form = element('form', 'inline-form');
    const field = element('div', 'field-group');
    const selectId = `add-semester-${safeId(categoryId)}-${safeId(yearTitle)}`;
    field.appendChild(element('label', '', { for: selectId }, 'סמסטר'));
    const select = element('select', '', { id: selectId, name: 'semester', required: 'true' });
    const existing = getYear(categoryId, yearTitle)?.semesters || [];
    const available = SEMESTERS.filter((semester) => !existing.includes(semester));

    if (!available.length) {
      select.disabled = true;
      select.appendChild(element('option', '', { value: '' }, 'כל הסמסטרים כבר קיימים'));
    } else {
      available.forEach((semester) => select.appendChild(element('option', '', { value: semester }, semester)));
    }
    field.appendChild(select);

    const actions = element('div', 'inline-actions');
    const save = element('button', 'primary-button', { type: 'submit' }, 'שמור סמסטר');
    save.disabled = !available.length;
    const cancel = element('button', 'ghost-button', { type: 'button' }, 'ביטול');
    cancel.addEventListener('click', () => {
      addSemesterTarget = null;
      render();
    });
    actions.append(save, cancel);
    form.append(field, actions);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const semester = select.value;
      if (!SEMESTERS.includes(semester)) return;
      ensureSemester(state.structure, categoryId, yearTitle, semester);
      openLocation(categoryId, yearTitle, semester);
      addSemesterTarget = null;
      saveState();
      render();
    });

    return form;
  }

  function renderCourseForm(formState) {
    const node = refs.courseFormTemplate.content.firstElementChild.cloneNode(true);
    const title = node.querySelector('.form-title');
    const deleteButton = node.querySelector('.delete-course');
    const closeButton = node.querySelector('.close-form');
    const categorySelect = node.elements.category;
    const yearSelect = node.elements.year;
    const semesterSelect = node.elements.semester;
    const course = formState.mode === 'edit' ? state.courses.find((item) => item.id === formState.courseId) : null;

    title.textContent = formState.mode === 'edit' ? 'עריכת קורס' : 'הוספת קורס';
    CATEGORIES.forEach((category) => {
      categorySelect.appendChild(element('option', '', { value: category.id }, category.name));
    });

    const initialCategory = course?.category || formState.categoryId;
    categorySelect.value = initialCategory;
    fillYearOptions(yearSelect, initialCategory, course?.year || formState.year);
    semesterSelect.value = course?.semester || formState.semester;

    if (course) {
      node.elements.name.value = course.name;
      node.elements.number.value = course.number;
      node.elements.credits.value = course.credits;
      node.elements.grade.value = course.grade;
      node.elements.completed.checked = course.completed;
      node.elements.binary.checked = course.binary;
      deleteButton.classList.remove('hidden');
    } else {
      node.elements.name.value = '';
      node.elements.number.value = '';
      node.elements.credits.value = '';
      node.elements.grade.value = '';
      node.elements.completed.checked = false;
      node.elements.binary.checked = false;
    }

    categorySelect.addEventListener('change', () => {
      fillYearOptions(yearSelect, categorySelect.value, null);
    });

    closeButton.addEventListener('click', closeCourseModal);

    deleteButton.addEventListener('click', () => {
      if (!course) return;
      deleteCourse(course.id);
    });

    node.addEventListener('submit', (event) => {
      event.preventDefault();
      const payload = getCourseFormPayload(node);
      if (!payload) return;

      ensureSemester(state.structure, payload.category, payload.year, payload.semester);

      if (course) {
        Object.assign(course, payload);
      } else {
        state.courses.push({
          id: createId(),
          ...payload,
          order: nextOrder()
        });
      }

      openLocation(payload.category, payload.year, payload.semester);
      activeForm = null;
      saveState();
      render();
    });

    return node;
  }

  function getCourseFormPayload(form) {
    const name = form.elements.name.value.trim();
    const number = form.elements.number.value.trim();
    const credits = Number(form.elements.credits.value);
    const gradeRaw = form.elements.grade.value.trim();
    const grade = gradeRaw === '' ? '' : Number(gradeRaw);
    const category = form.elements.category.value;
    const year = form.elements.year.value.trim();
    const semester = form.elements.semester.value;

    if (!name) {
      alert('צריך להזין שם קורס.');
      form.elements.name.focus();
      return null;
    }

    if (!Number.isFinite(credits) || credits <= 0) {
      alert('נק״ז חייב להיות מספר חיובי.');
      form.elements.credits.focus();
      return null;
    }

    if (gradeRaw !== '' && (!Number.isFinite(grade) || grade < 0 || grade > 100)) {
      alert('ציון חייב להיות בין 0 ל-100, או ריק.');
      form.elements.grade.focus();
      return null;
    }

    if (!CATEGORIES.some((item) => item.id === category)) {
      alert('קטגוריה לא תקינה.');
      return null;
    }

    if (!year) {
      alert('צריך לבחור שנה.');
      form.elements.year.focus();
      return null;
    }

    if (!SEMESTERS.includes(semester)) {
      alert('סמסטר חייב להיות א, ב או ג.');
      form.elements.semester.focus();
      return null;
    }

    return {
      name,
      number,
      credits,
      grade: gradeRaw === '' ? '' : Number(grade.toFixed(1)),
      category,
      year,
      semester,
      completed: form.elements.completed.checked,
      binary: form.elements.binary.checked
    };
  }

  function fillYearOptions(select, categoryId, selectedYear) {
    select.replaceChildren();
    const years = state.structure[categoryId] || [];
    years.forEach((year) => {
      select.appendChild(element('option', '', { value: year.title }, year.title));
    });
    if (selectedYear && years.some((year) => year.title === selectedYear)) {
      select.value = selectedYear;
    } else if (years[0]) {
      select.value = years[0].title;
    }
  }

  function deleteCourse(courseId) {
    const course = state.courses.find((item) => item.id === courseId);
    if (!course) return;
    if (!confirm(`למחוק את הקורס "${course.name}"?`)) return;
    state.courses = state.courses.filter((item) => item.id !== courseId);
    activeForm = null;
    saveState();
    render();
  }

  function deleteYear(categoryId, yearTitle) {
    const courses = getCoursesByYear(categoryId, yearTitle);
    const message = courses.length
      ? `למחוק את ${yearTitle}? הפעולה תמחק גם ${courses.length} קורסים וכל הסמסטרים שבתוכה.`
      : `למחוק את ${yearTitle}? הפעולה תמחק את כל הסמסטרים שבתוכה.`;
    if (!confirm(message)) return;

    state.structure[categoryId] = (state.structure[categoryId] || []).filter((year) => year.title !== yearTitle);
    state.courses = state.courses.filter((course) => !(course.category === categoryId && course.year === yearTitle));
    cleanupOpenStates(categoryId, yearTitle);
    activeForm = null;
    addSemesterTarget = null;
    saveState();
    render();
  }

  function deleteSemester(categoryId, yearTitle, semester) {
    const courses = getCoursesBySemester(categoryId, yearTitle, semester);
    const message = courses.length
      ? `למחוק את סמסטר ${semester}? הפעולה תמחק גם ${courses.length} קורסים.`
      : `למחוק את סמסטר ${semester}?`;
    if (!confirm(message)) return;

    const year = getYear(categoryId, yearTitle);
    if (year) year.semesters = year.semesters.filter((item) => item !== semester);
    state.courses = state.courses.filter((course) => !(course.category === categoryId && course.year === yearTitle && course.semester === semester));
    delete state.open[openKey('semester', categoryId, yearTitle, semester)];
    activeForm = null;
    saveState();
    render();
  }

  function toggleOpen(key) {
    state.open[key] = !(state.open[key] !== false);
    saveState();
    render();
  }

  function openLocation(categoryId, yearTitle, semester) {
    state.open[openKey('category', categoryId)] = true;
    state.open[openKey('year', categoryId, yearTitle)] = true;
    state.open[openKey('semester', categoryId, yearTitle, semester)] = true;
  }

  function cleanupOpenStates(categoryId, yearTitle) {
    Object.keys(state.open).forEach((key) => {
      if (key.includes(`:${categoryId}:`) && key.includes(encodeURIComponent(yearTitle))) {
        delete state.open[key];
      }
    });
  }

  function ensureYear(structure, categoryId, yearTitle) {
    if (!structure[categoryId]) structure[categoryId] = [];
    const exists = structure[categoryId].some((year) => year.title === yearTitle);
    if (!exists) structure[categoryId].push({ title: yearTitle, semesters: [] });
  }

  function ensureSemester(structure, categoryId, yearTitle, semester) {
    ensureYear(structure, categoryId, yearTitle);
    const year = structure[categoryId].find((item) => item.title === yearTitle);
    if (!year.semesters.includes(semester)) {
      year.semesters.push(semester);
      year.semesters.sort((a, b) => SEMESTERS.indexOf(a) - SEMESTERS.indexOf(b));
    }
  }

  function getYear(categoryId, yearTitle) {
    return (state.structure[categoryId] || []).find((year) => year.title === yearTitle);
  }

  function getCategoryRequirement(categoryId) {
    if (categoryId === 'mandatory') return mandatoryRequiredCredits;
    if (categoryId === 'general') return 6;
    return TRACKS[state.track].requirements[categoryId] || 0;
  }

  function getDegreeStats() {
    let totalRequired = 0;
    let completedActual = 0;
    let completedCapped = 0;

    CATEGORIES.forEach((category) => {
      const required = getCategoryRequirement(category.id);
      const completed = completedCredits(getCoursesByCategory(category.id));
      totalRequired += required;
      completedActual += completed;
      completedCapped += Math.min(completed, required);
    });

    return { totalRequired, completedActual, completedCapped };
  }

  function getCoursesByCategory(categoryId) {
    return state.courses.filter((course) => course.category === categoryId);
  }

  function getCoursesByYear(categoryId, yearTitle) {
    return state.courses.filter((course) => course.category === categoryId && course.year === yearTitle);
  }

  function getCoursesBySemester(categoryId, yearTitle, semester) {
    return state.courses.filter((course) => course.category === categoryId && course.year === yearTitle && course.semester === semester);
  }

  function completedCredits(courses) {
    return courses.reduce((sum, course) => sum + (course.completed ? Number(course.credits) || 0 : 0), 0);
  }

  function groupStats(courses) {
    return {
      completed: completedCredits(courses),
      average: weightedAverage(courses)
    };
  }

  function weightedAverage(courses) {
    const relevant = courses.filter((course) => course.completed && !course.binary && course.grade !== '' && Number.isFinite(Number(course.grade)) && Number(course.credits) > 0);
    const totalWeight = relevant.reduce((sum, course) => sum + Number(course.credits), 0);
    if (!totalWeight) return null;
    const weighted = relevant.reduce((sum, course) => sum + Number(course.grade) * Number(course.credits), 0);
    return weighted / totalWeight;
  }

  function shouldShowYear(categoryId, year, searchTerm) {
    if (!searchTerm) return true;
    return getCoursesByYear(categoryId, year.title).some(matchesSearch);
  }

  function shouldShowSemester(categoryId, yearTitle, semester, searchTerm) {
    if (!searchTerm) return true;
    return getCoursesBySemester(categoryId, yearTitle, semester).some(matchesSearch);
  }

  function matchesSearch(course) {
    const term = normalizedSearch();
    if (!term) return true;
    const haystack = [
      course.name,
      course.number,
      getCategoryName(course.category),
      course.year,
      `סמסטר ${course.semester}`,
      String(course.grade || ''),
      String(course.credits || '')
    ].join(' ').toLocaleLowerCase('he');
    return haystack.includes(term);
  }

  function normalizedSearch() {
    return refs.searchInput.value.trim().toLocaleLowerCase('he');
  }

  function sortCourses(courses) {
    const sort = state.sort || 'default';
    return [...courses].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name, 'he');
      if (sort === 'grade') {
        const ag = a.grade === '' ? -Infinity : Number(a.grade);
        const bg = b.grade === '' ? -Infinity : Number(b.grade);
        return bg - ag || a.name.localeCompare(b.name, 'he');
      }
      if (sort === 'credits') return Number(b.credits) - Number(a.credits) || a.name.localeCompare(b.name, 'he');
      return Number(a.order) - Number(b.order);
    });
  }

  function getCategoryName(categoryId) {
    return CATEGORIES.find((category) => category.id === categoryId)?.name || categoryId;
  }

  function suggestNextYearName(categoryId) {
    const count = (state.structure[categoryId] || []).length;
    const names = ['שנה ה', 'שנה ו', 'שנה ז', 'שנת השלמות', 'שנת תזה'];
    return names[count - DEFAULT_YEARS.length] || '';
  }

  function exportBackup() {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'psagot-progress',
      version: BACKUP_VERSION,
      state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    downloadBlob(blob, `psagot-progress-backup.json`);
  }

  function importBackup(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const importedState = parsed.state || parsed;
        if (!confirm('לייבא את הגיבוי? הפעולה תחליף את המידע המקומי הקיים.')) return;
        state = normalizeState(importedState);
        applyTheme();
        saveState();
        activeForm = null;
        addYearCategory = null;
        addSemesterTarget = null;
        render();
      } catch (error) {
        console.error(error);
        alert('הקובץ לא נראה כמו גיבוי תקין.');
      }
    };
    reader.readAsText(file);
  }

  function exportPdfSummary() {
    const stats = getDegreeStats();
    const percent = stats.totalRequired > 0 ? clamp((stats.completedCapped / stats.totalRequired) * 100, 0, 100) : 0;
    refs.printSummary.innerHTML = '';

    const root = refs.printSummary;
    root.appendChild(element('h1', '', {}, 'סיכום התקדמות בתואר פסגות'));
    root.appendChild(element('p', '', {}, `מסלול: ${TRACKS[state.track].name}`));
    root.appendChild(element('p', '', {}, `התקדמות כללית: ${formatNumber(stats.completedCapped)} / ${formatNumber(stats.totalRequired)} נק״ז (${formatPercent(percent)}%)`));

    const categoryTable = element('table');
    categoryTable.appendChild(tableHeader(['קטגוריה', 'נק״ז שהושלם', 'דרישה', 'אחוז', 'ממוצע']));
    const categoryBody = element('tbody');
    CATEGORIES.forEach((category) => {
      const courses = getCoursesByCategory(category.id);
      const required = getCategoryRequirement(category.id);
      const completed = completedCredits(courses);
      const catPercent = required ? clamp((Math.min(completed, required) / required) * 100, 0, 100) : 0;
      categoryBody.appendChild(tableRow([
        category.name,
        `${formatNumber(completed)} נק״ז`,
        `${formatNumber(required)} נק״ז`,
        `${formatPercent(catPercent)}%`,
        formatAverageValue(weightedAverage(courses))
      ]));
    });
    categoryTable.appendChild(categoryBody);
    root.appendChild(element('h2', '', {}, 'סיכום קטגוריות'));
    root.appendChild(categoryTable);

    CATEGORIES.forEach((category) => {
      root.appendChild(element('h2', '', {}, category.name));
      const table = element('table');
      table.appendChild(tableHeader(['שנה', 'סמסטר', 'קורס', 'מספר', 'נק״ז', 'ציון', 'סטטוס']));
      const body = element('tbody');
      const courses = sortCourses(getCoursesByCategory(category.id));
      if (!courses.length) {
        body.appendChild(tableRow(['', '', 'אין קורסים', '', '', '', '']));
      } else {
        courses.forEach((course) => {
          body.appendChild(tableRow([
            course.year,
            course.semester,
            course.name,
            course.number || '',
            formatNumber(course.credits),
            course.binary ? 'עובר/נכשל' : (course.grade === '' ? '' : formatNumber(course.grade)),
            course.completed ? 'הושלם' : 'לא הושלם'
          ]));
        });
      }
      table.appendChild(body);
      root.appendChild(table);
    });

    window.setTimeout(() => window.print(), 50);
  }

  function tableHeader(items) {
    const thead = element('thead');
    const row = element('tr');
    items.forEach((item) => row.appendChild(element('th', '', {}, item)));
    thead.appendChild(row);
    return thead;
  }

  function tableRow(items) {
    const row = element('tr');
    items.forEach((item) => row.appendChild(element('td', '', {}, item)));
    return row;
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function applyTheme() {
    const resolved = currentTheme();
    document.documentElement.dataset.theme = resolved;
    const themeColor = resolved === 'dark' ? '#0f172a' : '#f7f8fc';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor);
    refs.themeToggle?.setAttribute('aria-label', resolved === 'dark' ? 'מעבר למצב בהיר' : 'מעבר למצב כהה');
  }

  function currentTheme() {
    if (state.theme === 'dark' || state.theme === 'light') return state.theme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('service-worker.js').catch((error) => {
        console.warn('Service worker registration failed', error);
      });
    });
  }

  function sumCredits(items) {
    return items.reduce((sum, item) => sum + Number(item.credits || 0), 0);
  }

  function nextOrder() {
    return state.courses.reduce((max, course) => Math.max(max, Number(course.order) || 0), 0) + 1;
  }

  function formatNumber(value) {
    const number = Number(value) || 0;
    return Number.isInteger(number) ? String(number) : number.toFixed(1);
  }

  function formatPercent(value) {
    const number = Number(value) || 0;
    return number >= 99.95 ? '100' : number.toFixed(1).replace('.0', '');
  }

  function formatAverageValue(value) {
    return value === null ? 'אין ממוצע' : formatNumber(value);
  }

  function formatAverageText(value) {
    return value === null ? 'אין ממוצע' : `ממוצע ${formatNumber(value)}`;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function createId() {
    if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
    return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function openKey(type, categoryId, yearTitle = '', semester = '') {
    return `${type}:${categoryId}:${encodeURIComponent(yearTitle)}:${encodeURIComponent(semester)}`;
  }

  function controlId(type, categoryId, yearTitle = '', semester = '') {
    return `${type}-${safeId(categoryId)}-${safeId(yearTitle)}-${safeId(semester)}`;
  }

  function safeId(value) {
    return encodeURIComponent(String(value)).replace(/%/g, 'x');
  }

  function element(tag, className = '', attrs = {}, text = null) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    Object.entries(attrs || {}).forEach(([key, value]) => {
      if (value === null || value === undefined) return;
      node.setAttribute(key, String(value));
    });
    if (text !== null && text !== undefined) node.textContent = String(text);
    return node;
  }
})();
