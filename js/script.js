/* =========================================================
   MCT DEPARTMENT WEBSITE — MAIN SCRIPT
   Department of Multimedia & Creative Technology, DIU
   This single file is shared by every page. Each block below
   checks whether its target element exists before running, so
   the same script.js works on every page without errors.
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------------------------------------------------------
     1. Decorative film-sprocket rail (both sides of viewport)
     --------------------------------------------------------- */
  function fillRail(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const count = Math.ceil(window.innerHeight / 22) + 2;
    el.innerHTML = '<div class="hole"></div>'.repeat(count);
  }
  fillRail('railL');
  fillRail('railR');
  window.addEventListener('resize', function () {
    fillRail('railL');
    fillRail('railR');
  });

  /* ---------------------------------------------------------
     2. Mobile navigation toggle
     --------------------------------------------------------- */
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  if (burger && navLinks) {
    burger.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  /* ---------------------------------------------------------
     3. Scroll-reveal animation for any element with .reveal
     --------------------------------------------------------- */
  const revealTargets = document.querySelectorAll('.reveal');
  if (revealTargets.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add('in');
      });
    }, { threshold: 0.1 });
    revealTargets.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------
     4. Scroll-to-top floating button
     --------------------------------------------------------- */
  const stBtn = document.getElementById('scrollTop');
  if (stBtn) {
    window.addEventListener('scroll', function () {
      stBtn.classList.toggle('show', window.scrollY > 700);
    });
    stBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------------------------------------------------
     5. Home page hero slideshow
     Cycles through a set of images representing department
     activities (studio work, labs, student productions).
     --------------------------------------------------------- */
  const slideWrap = document.getElementById('heroSlides');
  if (slideWrap) {
    const slides = slideWrap.querySelectorAll('.slide');
    const dotsWrap = slideWrap.querySelector('.dots');
    let current = 0;
    if (slides.length && dotsWrap) {
      slides.forEach(function (_, i) {
        const dot = document.createElement('span');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', function () { goTo(i); });
        dotsWrap.appendChild(dot);
      });
      function goTo(i) {
        slides[current].classList.remove('active');
        dotsWrap.children[current].classList.remove('active');
        current = i;
        slides[current].classList.add('active');
        dotsWrap.children[current].classList.add('active');
      }
      setInterval(function () {
        goTo((current + 1) % slides.length);
      }, 4200);
    }
  }

  /* ---------------------------------------------------------
     6. Gallery / Best Works page — render project cards
     --------------------------------------------------------- */
  const galleryGrid = document.getElementById('gallery-grid');
  if (galleryGrid) {
    const works = [
      ['3D Animation', 'sculpt', 'Character Sculpt: "Ronin"', 'ZBrush character sculpting study exploring hard-surface armor detailing.'],
      ['VFX', 'vfx', 'Comp Breakdown Reel', 'A layered VFX compositing breakdown produced for the Lighting & Rendering course.'],
      ['Film & Media', 'set', 'Short Film: "Monsoon"', 'A student short film production covering direction, cinematography and editing.'],
      ['Game Design', 'game', 'Playable Build: "Pixel Runner"', 'A 2D platformer built end-to-end as a Game Development coursework project.'],
      ['Visual Arts', 'sketch', 'Concept Art Series', 'Character and environment concept sketches from the Visual Arts & Communication track.'],
      ['3D Animation', 'anim', 'Character Rig Test', 'A walk-cycle and rig test produced for the Character Animation elective.'],
      ['Film & Media', 'edit', 'Post-Production Reel', 'A color-graded editing showreel produced in the department post-production lab.'],
      ['Visual Arts', 'type', 'Bangla Typography Study', 'An original Bangla font development exercise from the Typography module.'],
      ['Game Design', 'vr', 'VR Prototype: "Heritage Walk"', 'An immersive VR walkthrough prototype exploring architectural visualization.'],
      ['VFX', 'render', 'Environment Render', 'A fully lit and rendered 3D environment scene for Lighting & Rendering.'],
      ['Visual Arts', 'motion', 'Motion Graphics Reel', 'A title sequence and motion graphics showreel combining 2D animation and sound.'],
      ['Film & Media', 'story', 'Storyboard: "Last Train"', 'Pre-production storyboard panels for a narrative short film pitch.']
    ];
    galleryGrid.innerHTML = works.map(function (w) {
      return '<div class="frame">' +
        '<div class="ph"><img src="https://picsum.photos/seed/mctwork' + w[1] + '/500/380" alt="' + w[2] + '" loading="lazy"></div>' +
        '<div class="cap"><span class="kind mono">' + w[0] + '</span><h4>' + w[2] + '</h4><p>' + w[3] + '</p></div>' +
        '</div>';
    }).join('');
  }

  /* ---------------------------------------------------------
     7. Faculty page — render roster + live search / filter
     --------------------------------------------------------- */
  const facultyGrid = document.getElementById('faculty-grid');
  if (facultyGrid) {
    // [name, designation, qualification, photo filename, profile slug, email]
    const faculty = [
      ['Professor Dr. Md. Fokhray Hossain', 'Dean & Professor', 'PhD', 'b520b602c379adcac0e08070ed19cae3.png', 'fokhray'],
      ['Prof. Dr. Bimal Chandra Das', 'Associate Dean & Professor', 'PhD', 'f507a54dd5ad461bc08a181335de0d51.jpg', 'bimal'],
      ['Prof. Dr. Md Kabirul Islam', 'Professor & Dean', 'PhD', '29c07d00e8a21ecc5596d98e93279885.jpg', 'kislam'],
      ['Dr. Shaikh Muhammad Allayear', 'Professor & Proctor', 'PhD', 'e5d4324dd0e1922274a35b6a9fbf4295.jpg', 'Allayear'],
      ['Mr. Arif Ahmed', 'Professor of Practice', 'MFA', '27230be13e37e236476caf614079ef5f.jpg', 'aahmed'],
      ['Dr. Md. Samaun Hasan', 'Assistant Professor', 'PhD', '54c93a5185fc7cfe7e40e9616dff028c.jpg', 'samaun'],
      ['Mr. Mizanur Rahman', 'Assistant Professor', 'MSc', '33ceccfec6e516cd96bf9065043104c6.png', 'mizanur-mct'],
      ['Mr. Kazi Jahid Hasan', 'Assistant Professor', 'MSc', 'd30f4bd24ae3d5ed2f38650f2c6cb578.jpg', 'jahidmct'],
      ['Mr. Apurba Ghosh', 'Assistant Professor', 'MSc', '26fc2aa0c02bf15b477f89b62b0dd7b8.jpg', 'apurbamct'],
      ['Mr. Mirza Mohtashim Alam', 'Lecturer (Study Leave)', 'MSc', '4b8412a9c3614bc2e165339aefe01238.jpg', 'mohtashim'],
      ['Mr. S M Monowar Kayser', 'Lecturer', 'MSc', '4c56a658ddc11883738621dcb4e4002f.jpg', 'monowar'],
      ['Mr. Md Shafikul Islam', 'Lecturer', 'MSc', '5df986003359f5f10c1a800748df8fc3.jpg', 'shafikul']
    ];

    function render(list) {
      facultyGrid.innerHTML = list.map(function (f) {
        const email = 'firstname.mct@daffodilvarsity.edu.bd';
        return '<a class="fac-card" href="https://faculty.daffodilvarsity.edu.bd/profile/mct/' + f[4] + '.html" target="_blank" rel="noopener" ' +
          'data-name="' + f[0].toLowerCase() + '" data-role="' + f[1].toLowerCase() + '">' +
          '<div class="ph"><img src="https://faculty.daffodilvarsity.edu.bd/images/teacher/' + f[3] + '" alt="' + f[0] + '" loading="lazy"></div>' +
          '<div class="fi"><h4>' + f[0] + '</h4><span class="desig">' + f[1] + '</span><span class="qual">' + f[2] + '</span></div>' +
          '</a>';
      }).join('');
    }
    render(faculty);

    const searchBox = document.getElementById('facultySearch');
    if (searchBox) {
      searchBox.addEventListener('input', function () {
        const q = searchBox.value.trim().toLowerCase();
        const filtered = faculty.filter(function (f) {
          return f[0].toLowerCase().includes(q) || f[1].toLowerCase().includes(q);
        });
        render(filtered);
      });
    }
  }

  /* ---------------------------------------------------------
     8. Courses page — live search / filter across the tables
     --------------------------------------------------------- */
  const courseSearch = document.getElementById('courseSearch');
  if (courseSearch) {
    const rows = document.querySelectorAll('.course-table tbody tr');
    courseSearch.addEventListener('input', function () {
      const q = courseSearch.value.trim().toLowerCase();
      rows.forEach(function (row) {
        const text = row.textContent.toLowerCase();
        row.classList.toggle('hidden-row', q.length > 0 && !text.includes(q));
      });
    });
  }

  /* ---------------------------------------------------------
     9. Contact page — client-side validation + mailto submit
     --------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const nameField = document.getElementById('fname');
      const emailField = document.getElementById('femail');
      const msgField = document.getElementById('fmsg');
      let valid = true;

      [nameField, emailField, msgField].forEach(function (f) {
        const wrap = f.closest('.field');
        const isEmpty = f.value.trim() === '';
        const badEmail = f === emailField && !/^\S+@\S+\.\S+$/.test(f.value.trim());
        if (isEmpty || badEmail) {
          wrap.classList.add('invalid');
          valid = false;
        } else {
          wrap.classList.remove('invalid');
        }
      });

      if (!valid) return;

      const track = document.getElementById('ftrack') ? document.getElementById('ftrack').value : 'General Inquiry';
      const body = encodeURIComponent(
        'Name: ' + nameField.value + '\n' +
        'Email: ' + emailField.value + '\n' +
        'Subject: ' + track + '\n\n' +
        msgField.value
      );

      const successBox = document.getElementById('formSuccess');
      if (successBox) successBox.classList.add('show');

      window.location.href = 'mailto:mctoffice@daffodilvarsity.edu.bd?subject=' +
        encodeURIComponent('Website Inquiry — ' + track) + '&body=' + body;

      contactForm.reset();
    });
  }

});
