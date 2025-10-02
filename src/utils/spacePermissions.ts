export type SpaceRole = 'owner' | 'member' | 'expert' | 'viewer';

export type SpacePermissions = {
  overview: { view: boolean; edit?: boolean };
  posts: { view: boolean; create?: boolean };
  research: { view: boolean; upload?: boolean };
  prototypes: { view: boolean; upload?: boolean };
  experts: { view: boolean; contribute?: boolean };
  ledger: { view: boolean };
  contract: { view: boolean; upload?: boolean; accept?: boolean };
  files: { view: boolean; upload?: boolean };
};

const permissionsMap: Record<SpaceRole, SpacePermissions> = {
  owner: {
    overview: { view: true, edit: true },
    posts: { view: true, create: true },
    research: { view: true, upload: true },
    prototypes: { view: true, upload: true },
    experts: { view: true, contribute: true },
    ledger: { view: true },
    contract: { view: true, upload: true, accept: true },
    files: { view: true, upload: true },
  },
  member: {
    overview: { view: true, edit: false },
    posts: { view: true, create: true },
    research: { view: true, upload: true },
    prototypes: { view: true, upload: false },
    experts: { view: true, contribute: false },
    ledger: { view: true },
    contract: { view: true, accept: true },
    files: { view: true, upload: true },
  },
  expert: {
    overview: { view: true, edit: false },
    posts: { view: true, create: false },
    research: { view: true, upload: false },
    prototypes: { view: true, upload: false },
    experts: { view: true, contribute: true },
    ledger: { view: true },
    contract: { view: true, accept: true },
    files: { view: true, upload: true },
  },
  viewer: {
    overview: { view: true, edit: false },
    posts: { view: false },
    research: { view: false },
    prototypes: { view: false },
    experts: { view: false },
    ledger: { view: false },
    contract: { view: false },
    files: { view: false },
  },
};

export function getPermissionsForRole(role: SpaceRole): SpacePermissions {
  return permissionsMap[role];
}


