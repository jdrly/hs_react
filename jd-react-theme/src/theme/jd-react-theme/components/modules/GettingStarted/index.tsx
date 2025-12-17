import { ModuleFields, TextField, RichTextField, ImageField } from '@hubspot/cms-components/fields';
import { RichText } from '@hubspot/cms-components';
import PropTypes from 'prop-types';
import logo from '../../../assets/sprocket.svg';
import '../../../utils/initDevStyles';

export function Component({ fieldValues, hublParameters }) {
    const { src, alt, width, height } = fieldValues.logo;
    const { brandColors } = hublParameters;

    return (
        <div
            className="mx-auto"
            style={{
                backgroundColor: brandColors?.color,
                opacity: brandColors?.opacity,
            }}
        >
            <img src={src} alt={alt} width={width} height={height} />
            <h1>{fieldValues.headline}</h1>
            <RichText fieldPath="gettingStarted" />
            <div className="button">
                <a href="https://github.com/HubSpot/cms-react/tree/main/examples">Examples</a>
                <a href="https://github.hubspot.com/cms-react/">Read the Docs</a>
            </div>
        </div>
    );
}

Component.propTypes = {
    fieldValues: PropTypes.shape({
        logo: PropTypes.shape({
            src: PropTypes.string,
            alt: PropTypes.string,
            width: PropTypes.number,
            height: PropTypes.number,
        }),
        headline: PropTypes.string,
        gettingStarted: PropTypes.string,
    }).isRequired,
    hublParameters: PropTypes.shape({
        brandColors: PropTypes.shape({
            color: PropTypes.string,
            opacity: PropTypes.number,
        }),
    }),
};

Component.defaultProps = {
    hublParameters: {},
};

const richTextFieldDefaultValue = `
<div>
    <div>
        <span>
            Deploy to your theme by running <pre>npm run deploy</pre> from the root directory
        </span>
    </div>
</div>
`;

export const fields = (
    <ModuleFields>
        <ImageField
            name="logo"
            label="Logo"
            default={{ src: logo, height: 100, alt: 'HubSpot logo' }}
            resizable={true}
        />
        <TextField name="headline" label="Headline" default="Getting Started with CMS React" />
        <RichTextField name="gettingStarted" label="Getting Started" default={richTextFieldDefaultValue} />
    </ModuleFields>
);

export const meta = {
    label: 'Getting Started with CMS React',
};
