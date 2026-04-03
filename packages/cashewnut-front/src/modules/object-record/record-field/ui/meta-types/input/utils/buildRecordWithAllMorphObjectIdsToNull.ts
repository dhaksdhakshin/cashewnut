import { type FieldMetadataItemRelation } from '@/object-metadata/types/FieldMetadataItemRelation';
import { type RelationType } from 'cashewnut-shared/types';
import { computeMorphRelationFieldName } from 'cashewnut-shared/utils';

export const buildRecordWithAllMorphObjectIdsToNull = ({
  morphRelations,
  fieldName,
  relationType,
}: {
  morphRelations: FieldMetadataItemRelation[];
  fieldName: string;
  relationType: RelationType;
}): Record<string, null> => {
  return morphRelations.reduce(
    (acc, morphRelation) => {
      const computedFieldName = computeMorphRelationFieldName({
        fieldName,
        relationType,
        targetObjectMetadataNameSingular:
          morphRelation.targetObjectMetadata.nameSingular,
        targetObjectMetadataNamePlural:
          morphRelation.targetObjectMetadata.namePlural,
      });
      acc[`${computedFieldName}Id`] = null;
      return acc;
    },
    {} as Record<string, null>,
  );
};
