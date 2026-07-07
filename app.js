document.addEventListener("DOMContentLoaded", () => {

  // ========= Part 1: Sob Page er Video/Image Control =========
  const mediaLinks = {
    homeMedia: "https://i.ibb.co/TDRp2qY1/image.png",
    bloodMedia: "https://i.ibb.co/tT7Y9SRN/image.png",
    emergencyMedia: "https://i.ibb.co/vhJqZgQ/police.png",
    memberMedia: "https://i.ibb.co/jT0pQ2b/event.png",
    exploreMedia: "https://i.ibb.co/jT0pQ2b/event.png",
    donateMedia: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }

  for(const id in mediaLinks){
    const box = document.getElementById(id);
    if(box){
      const url = mediaLinks[id];
      if (url.includes("youtube.com/embed") || url.includes("facebook.com/plugins/video")) {
        // Video er jonno
        box.innerHTML = `<iframe src="${url}" frameborder="0" allowfullscreen style="width:100%; height:220px; display:block; border:none;"></iframe>` + box.innerHTML;
      } else {
        // Image er jonno - FIX
        box.innerHTML = `<img src="${url}" alt="Media" style="width:100%; height:auto; display:block; object-fit:cover;">` + box.innerHTML;
      }
    }
  }
  // ========= Part 1 End =========

  // ========= Part 2: Profile Link Click System =========
  const profileLinks = document.querySelectorAll('.profile-link');

  profileLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();

      const data = {
        name: link.dataset.name,
        designation: link.dataset.designation,
        phone: link.dataset.phone,
        photo: link.dataset.photo,
        thikana: link.dataset.thikana,
        id: link.dataset.id,
        pesha: link.dataset.pesha,
        bio: link.dataset.bio
      };

      localStorage.setItem('memberProfile', JSON.stringify(data));
      window.location.href = `profile.html`;
    });
  });
  // ========= Part 2 End =========

});
// ========= Part 3: Bottom Nav Hide/Show on Scroll =========
  let lastScrollTop = 0;
  const bottomNav = document.querySelector('.bottom-nav');
  let isScrolling;

  window.addEventListener('scroll', function() {
    // scroll stop howar 100ms por check korbe - jate ghosa na lage
    window.clearTimeout(isScrolling);
    isScrolling = setTimeout(function() {
      
      let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Nicher dike scroll korle
        bottomNav.classList.add('hide-nav');
      } else {
        // Uporer dike scroll korle
        bottomNav.classList.remove('hide-nav');
      }
      lastScrollTop = scrollTop;

    }, 100); // 100ms delay

  }, false);
  // ========= Part 3 End =========