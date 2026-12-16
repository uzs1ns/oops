(function () {
  function removeBadRows(root) {
    var scope = root || document;
    var rows = scope.querySelectorAll('tr[role="row"]');
    rows.forEach(function (row) {
      var cells = row.querySelectorAll('td');
      if (cells.length < 1) return;
      for (var i = 0; i < cells.length; i++) {
        var t = cells[i].textContent.replace(/\u00A0/g, '').trim();
        if (t === '999') {
          row.remove();
          return;}
        if (t === '666') {
          row.remove();
          return;}
        if (t === '000000001') {
          row.remove();
          return;}
        if (t === '000000002') {
          row.remove();
          return;}}});}
  function init() {
    removeBadRows();
    var observer = new MutationObserver(function () {
      removeBadRows();});
    observer.observe(document.body, { childList: true, subtree: true });
    if (window.jQuery && jQuery.fn.dataTable) {
      jQuery(document).on('draw.dt', function () {
        removeBadRows();});}}
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();}})();
