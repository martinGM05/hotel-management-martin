import { StaffDirectory, type DirectoryProps } from './StaffDirectory';
import { findStaff } from './directory';

export default { title: 'Screens/Staff directory', component: StaffDirectory, parameters: { layout: 'fullscreen' } };

type DirectoryStory = { args: DirectoryProps };
export const FullDirectory = { args: { people: findStaff(''), query: '', locale: 'es' } } satisfies DirectoryStory;
export const SearchResult = { args: { people: findStaff('reception', 'en'), query: 'reception', locale: 'en' } } satisfies DirectoryStory;
export const NoMatches = { args: { people: [], query: 'unlisted', locale: 'es' } } satisfies DirectoryStory;
