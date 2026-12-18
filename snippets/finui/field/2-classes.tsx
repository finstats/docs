// # On an input of your own
// A select, a search box or a number wears the same look by its class, with a label of your own.

import { Icon } from '@/components/ui/icon';

export function LibraryFilter() {
  return (
    <>
      <label className="fui-field__search">
        <Icon name="search" size={14} />
        <input className="fui-field__input fui-field__input--search" type="search" placeholder="Find a film" aria-label="Find a film" />
      </label>
      <select className="fui-field__input" aria-label="Sort by" defaultValue="added">
        <option value="added">Newest first</option>
        <option value="name">By name</option>
      </select>
    </>
  );
}
